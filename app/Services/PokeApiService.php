<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

class PokeApiService
{
    // First and last Pokémon number of each generation
    private const GENERATIONS = [
        1 => [1, 151], 2 => [152, 251], 3 => [252, 386],
        4 => [387, 493], 5 => [494, 649], 6 => [650, 721],
        7 => [722, 809], 8 => [810, 905], 9 => [906, 1025],
    ];

    /**
     * @return array{total: int, results: list<array{name: string, url: string}>}
     */
    public function list(int $page, int $perPage): array
    {
        return Cache::remember("pokemon.page.$page.$perPage", now()->addHours(24), function () use ($page, $perPage) {
            $data = Http::acceptJson()->timeout(10)->retry(3, 500)
                ->get('https://pokeapi.co/api/v2/pokemon', [
                    'limit' => $perPage,
                    'offset' => ($page - 1) * $perPage,
                ])
                ->throw()
                ->json();

            return ['total' => $data['count'], 'results' => $data['results']];
        });
    }

    /**
     * @return list<array{id: int, name: string, image: string}>
     */
    public function generation(int $number): array
    {
        [$first, $last] = self::GENERATIONS[$number];

        $pokemon = [];

        foreach (array_slice($this->all(), $first - 1, $last - $first + 1) as $index => $item) {
            $pokemon[] = [
                'id' => $first + $index,
                'name' => $item['name'],
                'image' => '/sprites/'.($first + $index).'.png',
            ];
        }

        return $pokemon;

    }

    public function exists(int $id): bool
    {
        return isset($this->all()[$id - 1]);
    }

    /**
     * @return list<array{name: string, url: string}>
     */
    private function all(): array
    {
        try {
            return Cache::remember('pokemon.all', now()->addHours(24), fn () => Http::acceptJson()->timeout(10)->retry(3, 500)
                ->get('https://pokeapi.co/api/v2/pokemon', ['limit' => 1025])
                ->throw()
                ->json('results'));
        } catch (Throwable $exception) {
            Log::warning('PokéAPI catalog request failed; using local backup.', [
                'exception' => $exception->getMessage(),
            ]);

            $path = storage_path('app/pokemon-backup.json');
            $backup = is_readable($path) ? file_get_contents($path) : false;

            return $backup === false
                ? []
                : (json_decode($backup, true) ?? []);
        }
    }
}
