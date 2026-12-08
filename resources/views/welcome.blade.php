<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="theme-color" content="#080B1A">

        <title>New Year 2027 — Celebrate Every Second</title>

        @vite(['resources/css/app.css', 'resources/js/app.js'])
    </head>
    <body class="min-h-screen bg-[#080B1A] text-[#F8FAFC] antialiased">
        <main class="countdown-page relative isolate flex min-h-screen items-start justify-center overflow-x-clip px-3 py-6 sm:items-center sm:px-6 sm:py-10">
            <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                <div class="absolute left-[-8rem] top-[-8rem] h-80 w-80 rounded-full bg-[#A78BFA]/20 blur-3xl"></div>
                <div class="absolute bottom-[-10rem] right-[-7rem] h-96 w-96 rounded-full bg-[#38BDF8]/15 blur-3xl"></div>
                <div class="star-field"></div>
            </div>

            <section
                data-countdown
                data-state="upcoming"
                data-target-at-ms="{{ $targetAtMs }}"
                class="relative min-w-0 w-full max-w-5xl rounded-[32px] border border-white/10 bg-[#11152B]/95 px-4 py-7 shadow-2xl backdrop-blur sm:px-8 sm:py-10 lg:px-12"
                aria-labelledby="countdown-heading"
            >
                <div class="text-center">
                    <p class="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-[#38BDF8] sm:text-sm">
                        1 January 2027 · WIB
                    </p>
                    <h1 id="countdown-heading" class="break-words text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                        Celebrate Every Second
                    </h1>
                </div>

                <div data-countdown-panel class="mt-8 sm:mt-10">
                    <p class="sr-only" id="countdown-description">
                        Waktu tersisa hingga 1 Januari 2027 pukul 00.00 WIB.
                    </p>
                    <div
                        class="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:gap-5"
                        role="timer"
                        aria-live="off"
                        aria-describedby="countdown-description"
                    >
                        @foreach ([
                            'days' => 'Hari',
                            'hours' => 'Jam',
                            'minutes' => 'Menit',
                            'seconds' => 'Detik',
                        ] as $unit => $label)
                            <div class="countdown-card min-w-0 rounded-2xl border border-white/10 bg-[#191E38] px-2 py-4 text-center sm:px-4 sm:py-6 lg:px-5 lg:py-7">
                                <span
                                    data-unit="{{ $unit }}"
                                    class="block tabular-nums text-3xl font-extrabold leading-none text-[#F8FAFC] sm:text-5xl lg:text-6xl"
                                    aria-label="Memuat {{ $label }}"
                                >--</span>
                                <span class="mt-3 block text-xs font-bold uppercase tracking-[0.12em] text-[#CBD5E1] sm:text-sm sm:tracking-[0.2em]">
                                    {{ $label }}
                                </span>
                            </div>
                        @endforeach
                    </div>
                </div>

                <div
                    data-celebration-panel
                    hidden
                    class="mt-8 text-center sm:mt-10"
                    role="status"
                    aria-live="assertive"
                >
                    <div class="celebration-orb mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-[#FACC15]/40 bg-[#FACC15]/10 text-5xl sm:h-36 sm:w-36 sm:text-6xl" aria-hidden="true">
                        🎆
                    </div>
                    <p class="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#FACC15] sm:text-sm sm:tracking-[0.35em]">2027 Has Arrived</p>
                    <h2 class="mt-3 break-words text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">Happy New Year 2027!</h2>
                    <p class="mx-auto mt-4 max-w-xl text-base text-[#CBD5E1] sm:text-lg">
                        Waktu perayaan telah dimulai. Semoga tahun baru membawa harapan baru.
                    </p>
                </div>

                <div class="mt-6 min-h-6 text-center">
                    <p
                        data-sync-status
                        data-state="syncing"
                        class="text-sm text-[#94A3B8]"
                        role="status"
                        aria-live="polite"
                    >
                        Menyiapkan sinkronisasi waktu.
                    </p>
                </div>
            </section>
        </main>
    </body>
</html>
