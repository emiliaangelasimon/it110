<?php

namespace Tests\Unit;

use App\Services\PokeApiService;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class PokeApiServiceTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        Cache::flush();
    }

    public function test_list_results_are_cached(): void
    {
        Http::fake([
            'https://pokeapi.co/api/v2/pokemon*' => Http::response([
                'count' => 1025,
                'results' => [
                    ['name' => 'bulbasaur', 'url' => 'https://pokeapi.co/api/v2/pokemon/1/'],
                ],
            ]),
        ]);

        $service = app(PokeApiService::class);

        $first = $service->list(1, 20);
        $second = $service->list(1, 20);

        $this->assertSame($first, $second);
        Http::assertSentCount(1);
    }

    public function test_generation_uses_local_backup_when_api_fails(): void
    {
        Http::fake([
            '*' => Http::response([], 503),
        ]);

        $pokemon = app(PokeApiService::class)->generation(1);

        $this->assertCount(151, $pokemon);
        $this->assertSame('bulbasaur', $pokemon[0]['name']);
        $this->assertSame('/sprites/1.png', $pokemon[0]['image']);
        Http::assertSentCount(3);
    }
}
