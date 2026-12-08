import test from 'node:test';
import assert from 'node:assert/strict';

import {
    calculateClockOffset,
    calculateCountdown,
    clampRemainingTime,
    createCountdownLifecycle,
    getRetryDelay,
    padCountdownValue,
} from '../../resources/js/countdown.js';

function createTimerHarness() {
    let nextId = 1;
    const intervals = new Map();
    const timeouts = new Map();

    return {
        intervals,
        timeouts,
        setInterval(callback, delay) {
            const id = nextId++;
            intervals.set(id, { callback, delay });
            return id;
        },
        clearInterval(id) {
            intervals.delete(id);
        },
        setTimeout(callback, delay) {
            const id = nextId++;
            timeouts.set(id, { callback, delay });
            return id;
        },
        clearTimeout(id) {
            timeouts.delete(id);
        },
        tickIntervals(delay) {
            [...intervals.values()]
                .filter((timer) => timer.delay === delay)
                .forEach((timer) => timer.callback());
        },
        runNextTimeout() {
            const [id, timer] = timeouts.entries().next().value ?? [];
            if (timer) {
                timeouts.delete(id);
                timer.callback();
                return timer.delay;
            }

            return null;
        },
    };
}

async function flushPromises() {
    for (let index = 0; index < 8; index += 1) {
        await Promise.resolve();
    }
}

function createLifecycle({
    targetAtMs = 10000,
    now = () => 0,
    synchronize,
    onUpdate = () => {},
    onSyncStatus = () => {},
}) {
    const timers = createTimerHarness();
    const lifecycle = createCountdownLifecycle({
        targetAtMs,
        now,
        synchronize,
        onUpdate,
        onSyncStatus,
        setIntervalFn: timers.setInterval,
        clearIntervalFn: timers.clearInterval,
        setTimeoutFn: timers.setTimeout,
        clearTimeoutFn: timers.clearTimeout,
    });

    return { lifecycle, timers };
}

test('decomposes remaining milliseconds into days, hours, minutes, and seconds', () => {
    const result = calculateCountdown(((1 * 24 * 60 * 60) + (2 * 60 * 60) + (3 * 60) + 4) * 1000);

    assert.deepEqual(result, {
        days: 1,
        hours: 2,
        minutes: 3,
        seconds: 4,
        remainingMs: 93784000,
        completed: false,
    });
});

test('pads countdown values and handles non-numeric values', () => {
    assert.equal(padCountdownValue(7), '07');
    assert.equal(padCountdownValue(24), '24');
    assert.equal(padCountdownValue(-1), '00');
    assert.equal(padCountdownValue(Number.NaN), '00');
});

test('clamps completed, negative, and invalid countdown values', () => {
    assert.equal(clampRemainingTime(1000, 2000), 0);
    assert.equal(calculateCountdown(-500).completed, true);
    assert.equal(calculateCountdown(Number.NaN).remainingMs, 0);
    assert.equal(clampRemainingTime(Number.NaN, 1000), null);
});

test('detects the target already reached', () => {
    const result = calculateCountdown(clampRemainingTime(1000, 1000));

    assert.equal(result.completed, true);
    assert.equal(result.days, 0);
    assert.equal(result.hours, 0);
    assert.equal(result.minutes, 0);
    assert.equal(result.seconds, 0);
});

test('calculates clock offset from server time and response round trip', () => {
    const offset = calculateClockOffset(
        1_000_000,
        900_000,
        100,
        300,
    );

    assert.equal(offset, 100100);
});

test('returns null for invalid clock synchronization data', () => {
    assert.equal(calculateClockOffset(Number.NaN, 100, 100, 200), null);
    assert.equal(calculateClockOffset(100, 100, Number.NaN, 200), null);
});

test('keeps a normal countdown running before the target', async () => {
    const updates = [];
    const { lifecycle, timers } = createLifecycle({
        synchronize: async () => ({ targetAtMs: 10000, offsetMs: 0 }),
        onUpdate: (state) => updates.push(state),
    });

    lifecycle.start();
    await flushPromises();

    assert.equal(updates.at(-1).completed, false);
    assert.equal(updates.at(-1).seconds, 10);
    assert.equal(timers.intervals.size, 2);
});

test('ignores a synchronization result that arrives after disposal', async () => {
    let resolveSync;
    const updates = [];
    const syncStatuses = [];
    const { lifecycle, timers } = createLifecycle({
        synchronize: () => new Promise((resolve) => {
            resolveSync = resolve;
        }),
        onUpdate: (state) => updates.push(state),
        onSyncStatus: (...status) => syncStatuses.push(status),
    });

    lifecycle.start();
    const updateCount = updates.length;
    const statusCount = syncStatuses.length;
    lifecycle.dispose();

    resolveSync({ targetAtMs: 20000, offsetMs: 1000 });
    await flushPromises();

    assert.equal(updates.length, updateCount);
    assert.equal(syncStatuses.length, statusCount);
    assert.equal(lifecycle.getState().isServerSynced, false);
    assert.equal(timers.intervals.size, 0);
    assert.equal(timers.timeouts.size, 0);
});

test('stops countdown and periodic synchronization when target is reached', async () => {
    let currentTime = 0;
    let syncRequests = 0;
    const { lifecycle, timers } = createLifecycle({
        now: () => currentTime,
        synchronize: async () => {
            syncRequests += 1;
            return { targetAtMs: 10000, offsetMs: 0 };
        },
    });

    lifecycle.start();
    await flushPromises();
    currentTime = 10000;
    timers.tickIntervals(1000);

    assert.equal(lifecycle.getState().isCompleted, true);
    assert.equal(timers.intervals.size, 0);
    timers.tickIntervals(30000);
    assert.equal(syncRequests, 1);
});

test('restarts one countdown and sync interval when server corrects local completion', async () => {
    let resolveSync;
    const updates = [];
    const { lifecycle, timers } = createLifecycle({
        now: () => 11000,
        synchronize: () => new Promise((resolve) => {
            resolveSync = resolve;
        }),
        onUpdate: (state) => updates.push(state),
    });

    lifecycle.start();
    assert.equal(lifecycle.getState().isCompleted, true);
    assert.equal(timers.intervals.size, 0);

    resolveSync({ targetAtMs: 10000, offsetMs: -2000 });
    await flushPromises();

    assert.equal(lifecycle.getState().isCompleted, false);
    assert.equal(updates.at(-1).remainingMs, 1000);
    assert.equal([...timers.intervals.values()].filter((timer) => timer.delay === 1000).length, 1);
    assert.equal([...timers.intervals.values()].filter((timer) => timer.delay === 30000).length, 1);
});

test('recovers from a failed synchronization and resets retry state on success', async () => {
    let attempts = 0;
    const { lifecycle, timers } = createLifecycle({
        synchronize: async () => {
            attempts += 1;
            if (attempts === 1) {
                throw new Error('offline');
            }

            return { targetAtMs: 10000, offsetMs: 0 };
        },
    });

    lifecycle.start();
    await flushPromises();
    assert.equal(lifecycle.getState().retryAttempt, 1);
    assert.equal(timers.runNextTimeout(), 5000);
    await flushPromises();

    assert.equal(attempts, 2);
    assert.equal(lifecycle.getState().isServerSynced, true);
    assert.equal(lifecycle.getState().retryAttempt, 0);
    assert.equal(lifecycle.getState().hasRetryTimeout, false);
});

test('retry backoff grows to and remains capped at 60 seconds', async () => {
    const delays = [];
    const { lifecycle, timers } = createLifecycle({
        synchronize: async () => {
            throw new Error('offline');
        },
    });

    lifecycle.start();
    await flushPromises();

    for (const expectedDelay of [5000, 10000, 20000, 40000, 60000, 60000]) {
        const delay = timers.runNextTimeout();
        delays.push(delay);
        await flushPromises();
        assert.equal(delay, expectedDelay);
    }

    assert.deepEqual(delays, [5000, 10000, 20000, 40000, 60000, 60000]);
    assert.equal(timers.timeouts.size, 1);
});

test('preserves a pending retry when unsynchronized local time reaches the target', async () => {
    let currentTime = 0;
    const { lifecycle, timers } = createLifecycle({
        now: () => currentTime,
        synchronize: async () => {
            throw new Error('offline');
        },
    });

    lifecycle.start();
    await flushPromises();
    assert.equal(timers.timeouts.size, 1);

    currentTime = 10000;
    timers.tickIntervals(1000);

    assert.equal(lifecycle.getState().isCompleted, true);
    assert.equal(timers.intervals.size, 0);
    assert.equal(lifecycle.getState().isServerSynced, false);
    assert.equal(lifecycle.getState().hasRetryTimeout, true);
    assert.equal(timers.timeouts.size, 1);
});

test('a preserved retry restores countdown when server time is before target', async () => {
    let currentTime = 0;
    let attempts = 0;
    const { lifecycle, timers } = createLifecycle({
        now: () => currentTime,
        synchronize: async () => {
            attempts += 1;
            if (attempts === 1) {
                throw new Error('offline');
            }

            return { targetAtMs: 10000, offsetMs: -2000 };
        },
    });

    lifecycle.start();
    await flushPromises();
    currentTime = 10000;
    timers.tickIntervals(1000);

    assert.equal(lifecycle.getState().isCompleted, true);
    assert.equal(lifecycle.getState().hasRetryTimeout, true);
    assert.equal(timers.runNextTimeout(), 5000);
    await flushPromises();

    assert.equal(lifecycle.getState().isCompleted, false);
    assert.equal(lifecycle.getState().isServerSynced, true);
    assert.equal(lifecycle.getState().hasRetryTimeout, false);
    assert.equal([...timers.intervals.values()].filter((timer) => timer.delay === 1000).length, 1);
    assert.equal([...timers.intervals.values()].filter((timer) => timer.delay === 30000).length, 1);
});

test('clears every timer when a preserved retry confirms the target has passed', async () => {
    let currentTime = 0;
    let attempts = 0;
    const { lifecycle, timers } = createLifecycle({
        now: () => currentTime,
        synchronize: async () => {
            attempts += 1;
            if (attempts === 1) {
                throw new Error('offline');
            }

            return { targetAtMs: 10000, offsetMs: 0 };
        },
    });

    lifecycle.start();
    await flushPromises();
    currentTime = 10000;
    timers.tickIntervals(1000);
    assert.equal(lifecycle.getState().hasRetryTimeout, true);

    assert.equal(timers.runNextTimeout(), 5000);
    await flushPromises();

    assert.equal(lifecycle.getState().isServerSynced, true);
    assert.equal(lifecycle.getState().isCompleted, true);
    assert.equal(lifecycle.getState().hasCountdownInterval, false);
    assert.equal(lifecycle.getState().hasSyncInterval, false);
    assert.equal(lifecycle.getState().hasRetryTimeout, false);
    assert.equal(timers.intervals.size, 0);
    assert.equal(timers.timeouts.size, 0);
});

test('a late visitor enters completed state without starting timers', async () => {
    const updates = [];
    const { lifecycle, timers } = createLifecycle({
        now: () => 11000,
        synchronize: async () => ({ targetAtMs: 10000, offsetMs: 0 }),
        onUpdate: (state) => updates.push(state),
    });

    lifecycle.start();
    assert.equal(updates[0].completed, true);
    await flushPromises();

    assert.equal(lifecycle.getState().isCompleted, true);
    assert.equal(timers.intervals.size, 0);
    assert.equal(timers.timeouts.size, 0);
    assert.equal(lifecycle.getState().hasRetryTimeout, false);
});

test('repeated renders do not create duplicate intervals or retry timeouts', async () => {
    const { lifecycle, timers } = createLifecycle({
        synchronize: async () => {
            throw new Error('offline');
        },
    });

    lifecycle.start();
    await flushPromises();
    lifecycle.render();
    lifecycle.render();

    assert.equal([...timers.intervals.values()].filter((timer) => timer.delay === 1000).length, 1);
    assert.equal([...timers.intervals.values()].filter((timer) => timer.delay === 30000).length, 1);
    assert.equal(timers.timeouts.size, 1);
    assert.equal(lifecycle.getState().hasRetryTimeout, true);
});

test('retry delay helper follows the required bounded sequence', () => {
    assert.deepEqual(
        [1, 2, 3, 4, 5, 6].map(getRetryDelay),
        [5000, 10000, 20000, 40000, 60000, 60000],
    );
});
