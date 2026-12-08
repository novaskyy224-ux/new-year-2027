<?php

namespace Tests\Feature;

use Carbon\CarbonImmutable;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class ServerTimeTest extends TestCase
{
    protected function tearDown(): void
    {
        Carbon::setTestNow();

        parent::tearDown();
    }

    public function test_server_time_endpoint_is_public_and_returns_stable_data(): void
    {
        $now = Carbon::parse('2026-12-31 23:59:50', 'Asia/Jakarta');
        Carbon::setTestNow($now);

        $response = $this->getJson('/api/server-time');

        $response
            ->assertOk()
            ->assertJson([
                'server_now' => '2026-12-31T23:59:50+07:00',
                'target_at' => '2027-01-01T00:00:00+07:00',
                'timezone' => 'Asia/Jakarta',
            ])
            ->assertJsonStructure([
                'server_now',
                'target_at',
                'server_now_ms',
                'target_at_ms',
                'timezone',
            ]);

        $payload = $response->json();
        $this->assertSame(1798736390000, $payload['server_now_ms']);
        $this->assertSame(1798736400000, $payload['target_at_ms']);
    }

    public function test_target_timestamp_matches_exact_wib_instant(): void
    {
        $target = CarbonImmutable::createFromFormat(
            'Y-m-d H:i:s',
            '2027-01-01 00:00:00',
            'Asia/Jakarta',
        );

        $this->assertSame('2027-01-01T00:00:00+07:00', $target->toIso8601String());
        $this->assertSame('Asia/Jakarta', $target->timezoneName);
    }
}
