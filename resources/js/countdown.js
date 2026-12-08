export function calculateCountdown(remainingMs) {
    if (!Number.isFinite(remainingMs) || remainingMs <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, remainingMs: 0, completed: true };
    }

    const totalSeconds = Math.ceil(remainingMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return { days, hours, minutes, seconds, remainingMs: totalSeconds * 1000, completed: false };
}

export function padCountdownValue(value) {
    return Number.isFinite(value) ? String(Math.max(0, Math.trunc(value))).padStart(2, '0') : '00';
}

export function calculateClockOffset(serverNowMs, clientNowMs, requestStartMonotonicMs, responseMonotonicMs) {
    if (
        !Number.isFinite(serverNowMs)
        || !Number.isFinite(clientNowMs)
        || !Number.isFinite(requestStartMonotonicMs)
        || !Number.isFinite(responseMonotonicMs)
    ) {
        return null;
    }

    const roundTripMs = Math.max(0, responseMonotonicMs - requestStartMonotonicMs);
    const estimatedServerAtResponseMs = serverNowMs + roundTripMs / 2;

    return estimatedServerAtResponseMs - clientNowMs;
}

export function clampRemainingTime(targetMs, synchronizedNowMs) {
    if (!Number.isFinite(targetMs) || !Number.isFinite(synchronizedNowMs)) {
        return null;
    }

    return Math.max(0, targetMs - synchronizedNowMs);
}

export function getRetryDelay(attempt) {
    return Math.min(5000 * (2 ** Math.max(0, attempt - 1)), 60000);
}

export function createCountdownLifecycle({
    targetAtMs,
    synchronize,
    onUpdate,
    onSyncStatus,
    now = () => Date.now(),
    setIntervalFn = (callback, delay) => window.setInterval(callback, delay),
    clearIntervalFn = (timer) => window.clearInterval(timer),
    setTimeoutFn = (callback, delay) => window.setTimeout(callback, delay),
    clearTimeoutFn = (timer) => window.clearTimeout(timer),
}) {
    let currentTargetAtMs = targetAtMs;
    let clockOffsetMs = 0;
    let isServerSynced = false;
    let isSynchronizing = false;
    let isCompleted = false;
    let isDisposed = false;
    let retryAttempt = 0;
    let countdownInterval = null;
    let syncInterval = null;
    let retryTimeout = null;

    function clearCountdownInterval() {
        if (countdownInterval !== null) {
            clearIntervalFn(countdownInterval);
            countdownInterval = null;
        }
    }

    function clearSyncInterval() {
        if (syncInterval !== null) {
            clearIntervalFn(syncInterval);
            syncInterval = null;
        }
    }

    function clearRetryTimeout() {
        if (retryTimeout !== null) {
            clearTimeoutFn(retryTimeout);
            retryTimeout = null;
        }
    }

    function startCountdownInterval() {
        if (countdownInterval === null) {
            countdownInterval = setIntervalFn(render, 1000);
        }
    }

    function startSyncInterval() {
        if (syncInterval === null) {
            syncInterval = setIntervalFn(() => {
                void synchronizeNow();
            }, 30000);
        }
    }

    function render() {
        if (isDisposed) {
            return;
        }

        const remainingMs = clampRemainingTime(currentTargetAtMs, now() + clockOffsetMs);
        if (remainingMs === null) {
            return;
        }

        const state = calculateCountdown(remainingMs);
        isCompleted = state.completed;
        onUpdate({ ...state, isServerSynced });

        if (isCompleted) {
            clearCountdownInterval();
            clearSyncInterval();
            if (isServerSynced) {
                clearRetryTimeout();
            }
            return;
        }

        startCountdownInterval();
        startSyncInterval();
    }

    function scheduleRetry() {
        clearRetryTimeout();
        retryTimeout = setTimeoutFn(() => {
            retryTimeout = null;
            void synchronizeNow();
        }, getRetryDelay(retryAttempt));
    }

    async function synchronizeNow() {
        if (isDisposed || isSynchronizing || (isCompleted && isServerSynced)) {
            return;
        }

        isSynchronizing = true;
        clearRetryTimeout();
        onSyncStatus('syncing', isServerSynced);

        try {
            const result = await synchronize();
            if (isDisposed) {
                return;
            }

            if (!Number.isFinite(result.targetAtMs) || !Number.isFinite(result.offsetMs)) {
                throw new Error('Invalid server time synchronization result');
            }

            currentTargetAtMs = result.targetAtMs;
            clockOffsetMs = result.offsetMs;
            isServerSynced = true;
            retryAttempt = 0;
            onSyncStatus('success', true);
            render();
        } catch {
            if (isDisposed) {
                return;
            }

            retryAttempt += 1;
            onSyncStatus('error', isServerSynced);
            render();

            if (!isDisposed && !isServerSynced) {
                scheduleRetry();
            }
        } finally {
            isSynchronizing = false;
        }
    }

    function start() {
        if (isDisposed) {
            return;
        }

        render();
        void synchronizeNow();
    }

    function dispose() {
        isDisposed = true;
        clearCountdownInterval();
        clearSyncInterval();
        clearRetryTimeout();
    }

    return {
        start,
        render,
        synchronizeNow,
        dispose,
        getState: () => ({
            isCompleted,
            isServerSynced,
            retryAttempt,
            hasCountdownInterval: countdownInterval !== null,
            hasSyncInterval: syncInterval !== null,
            hasRetryTimeout: retryTimeout !== null,
        }),
    };
}
