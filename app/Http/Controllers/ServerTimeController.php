<?php

namespace App\Http\Controllers;

use Carbon\CarbonImmutable;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Carbon;

class ServerTimeController extends Controller
{
    public function __invoke(): JsonResponse
    {
        $timezone = (string) config('celebration.timezone');
        $serverNow = Carbon::now($timezone)->toImmutable();
        $targetAt = CarbonImmutable::createFromFormat(
            'Y-m-d H:i:s',
            (string) config('celebration.target_at'),
            $timezone,
        );

        return response()->json([
            'server_now' => $serverNow->toIso8601String(),
            'target_at' => $targetAt->toIso8601String(),
            'server_now_ms' => $serverNow->getTimestampMs(),
            'target_at_ms' => $targetAt->getTimestampMs(),
            'timezone' => $timezone,
        ]);
    }
}
