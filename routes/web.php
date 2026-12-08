<?php

use App\Http\Controllers\ServerTimeController;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    $timezone = (string) config('celebration.timezone');
    $targetAt = CarbonImmutable::createFromFormat(
        'Y-m-d H:i:s',
        (string) config('celebration.target_at'),
        $timezone,
    );

    return view('welcome', [
        'targetAtMs' => $targetAt->getTimestampMs(),
    ]);
});

Route::get('/api/server-time', ServerTimeController::class);
