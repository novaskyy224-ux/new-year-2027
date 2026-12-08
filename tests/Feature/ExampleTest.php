<?php

namespace Tests\Feature;

use Tests\TestCase;

class ExampleTest extends TestCase
{
    /**
     * A basic test example.
     */
    public function test_the_application_returns_a_successful_response(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
    }

    public function test_countdown_has_non_live_timer_and_separate_accessible_statuses(): void
    {
        $response = $this->get('/');
        $html = $response->getContent();

        $response
            ->assertSee('aria-live="off"', false)
            ->assertSee('aria-describedby="countdown-description"', false)
            ->assertSee('aria-live="polite"', false)
            ->assertSee('aria-live="assertive"', false);

        $this->assertMatchesRegularExpression(
            '/<div\s+data-countdown-panel(?![^>]*\shidden\b)[^>]*>/s',
            $html,
        );
        $this->assertMatchesRegularExpression(
            '/<div\s+data-celebration-panel\s+hidden\b[^>]*>/s',
            $html,
        );
    }
}
