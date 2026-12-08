import './bootstrap';
import {
    calculateClockOffset,
    createCountdownLifecycle,
    padCountdownValue,
} from './countdown.js';

const countdown = document.querySelector('[data-countdown]');

if (countdown) {
    const unitElements = {
        days: countdown.querySelector('[data-unit="days"]'),
        hours: countdown.querySelector('[data-unit="hours"]'),
        minutes: countdown.querySelector('[data-unit="minutes"]'),
        seconds: countdown.querySelector('[data-unit="seconds"]'),
    };
    const statusElement = countdown.querySelector('[data-sync-status]');
    const countdownPanel = countdown.querySelector('[data-countdown-panel]');
    const celebrationPanel = countdown.querySelector('[data-celebration-panel]');

    const initialTargetAtMs = Number(countdown.dataset.targetAtMs);
    const targetAtMs = Number.isFinite(initialTargetAtMs) ? initialTargetAtMs : null;
    let lifecycle = null;

    const nowMonotonic = () => (
        typeof performance !== 'undefined' && typeof performance.now === 'function'
            ? performance.now()
            : Date.now()
    );

    function setStatus(message, state = 'info') {
        if (!statusElement) {
            return;
        }

        statusElement.textContent = message;
        statusElement.dataset.state = state;
    }

    async function fetchServerTime() {
        const requestStart = nowMonotonic();
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 5000);

        try {
            const response = await fetch('/api/server-time', {
                headers: { Accept: 'application/json' },
                cache: 'no-store',
                signal: controller.signal,
            });

            if (!response.ok) {
                throw new Error('Server time request failed');
            }

            const data = await response.json();
            const responseReceived = nowMonotonic();
            const serverNowMs = Number(data.server_now_ms);
            const serverTargetMs = Number(data.target_at_ms);

            if (!Number.isFinite(serverNowMs) || !Number.isFinite(serverTargetMs)) {
                throw new Error('Invalid server time response');
            }

            const offset = calculateClockOffset(
                serverNowMs,
                Date.now(),
                requestStart,
                responseReceived,
            );

            if (offset === null) {
                throw new Error('Unable to calculate clock offset');
            }

            return { targetAtMs: serverTargetMs, offsetMs: offset };
        } finally {
            window.clearTimeout(timeout);
        }
    }

    lifecycle = createCountdownLifecycle({
        targetAtMs,
        synchronize: fetchServerTime,
        onUpdate(state) {
            if (state.completed) {
                if (countdownPanel) {
                    countdownPanel.hidden = true;
                }
                if (celebrationPanel) {
                    celebrationPanel.hidden = false;
                }
            } else {
                if (celebrationPanel) {
                    celebrationPanel.hidden = true;
                }
                if (countdownPanel) {
                    countdownPanel.hidden = false;
                }
            }

            if (state.completed) {
                return;
            }

            Object.entries(unitElements).forEach(([name, element]) => {
                if (element) {
                    element.textContent = padCountdownValue(state[name]);
                    element.setAttribute('aria-label', `${padCountdownValue(state[name])} ${name}`);
                }
            });

            countdown.dataset.state = state.remainingMs <= 10000 ? 'approaching' : 'upcoming';
        },
        onSyncStatus(status, previouslySynced) {
            if (status === 'syncing') {
                setStatus('Menyinkronkan waktu server.', 'syncing');
            } else if (status === 'success') {
                setStatus('Waktu tersinkron dengan server.', 'success');
            } else {
                setStatus(
                    previouslySynced
                        ? 'Sinkronisasi gagal. Menggunakan estimasi waktu terakhir.'
                        : 'Belum tersinkron. Countdown menggunakan jam lokal.',
                    'error',
                );
            }
        },
    });

    function handleVisibilityChange() {
        if (document.visibilityState === 'visible') {
            lifecycle.synchronizeNow();
        }
    }

    function handlePageHide() {
        lifecycle.dispose();
        document.removeEventListener('visibilitychange', handleVisibilityChange);
    }

    lifecycle.start();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide, { once: true });
}
