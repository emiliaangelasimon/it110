<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Throwable;

class PokeApiService
{
    // First and last Pokémon number of each generation
    private const GENERATIONS = [
        1 => [1, 151], 2 => [152, 251], 3 => [252, 386],
        4 => [387, 493], 5 => [494, 649], 6 => [650, 721],
        7 => [722, 809], 8 => [810, 905], 9 => [906, 1025],
    ];

    public function list(int $page, int $perPage): array
    {
        return Cache::remember("pokemon.page.$page.$perPage", now()->addHours(24), function () use ($page, $perPage) {
            $data = Http::timeout(10)->retry(3, 500)
                ->get('https://pokeapi.co/api/v2/pokemon', [
                    'limit' => $perPage,
                    'offset' => ($page - 1) * $perPage,
                ])
                ->throw()
                ->json();

            return ['total' => $data['count'], 'results' => $data['results']];
        });
    }

    public function generation(int $number): array
    {
        [$first, $last] = self::GENERATIONS[$number];

        return collect(array_slice($this->all(), $first - 1, $last - $first + 1))
            ->map(fn ($pokemon, $index) => [
                'id' => $first + $index,
                'name' => $pokemon['name'],
                'image' => '/sprites/' . ($first + $index) . '.png',
            ])
            ->all();
            
    }
    public function exists(int $id): bool
    {
        return isset($this->all()[$id - 1]);
    }
        public function details(int $id): array
    {
        return Cache::remember("pokemon.details.$id", now()->addHours(24), function () use ($id) {
            $data = Http::timeout(10)->retry(3, 500)
                ->get("https://pokeapi.co/api/v2/pokemon/$id")
                ->throw()
                ->json();

            return [
                'id' => $data['id'],
                'name' => $data['name'],
                'types' => collect($data['types'])->pluck('type.name')->all(),
                'height' => $data['height'] / 10,
                'weight' => $data['weight'] / 10,
                'abilities' => collect($data['abilities'])->pluck('ability.name')->all(),
            ];
        });
    }
        public function detailsWithFallback(int $id): array
    {
        try {
            return $this->details($id) + ['fromBackup' => false];
        } catch (Throwable) {
            $pokemon = $this->all()[$id - 1] ?? null;

            return [
                'id' => $id,
                'name' => $pokemon['name'] ?? 'unknown',
                'types' => [],
                'height' => null,
                'weight' => null,
                'abilities' => [],
                'fromBackup' => true,
            ];
        }
    }
    private function all(): array
    {
        try {
            return Cache::remember('pokemon.all', now()->addHours(24), fn () => Http::timeout(10)->retry(3, 500)
                ->get('https://pokeapi.co/api/v2/pokemon', ['limit' => 1025])
                ->throw()
                ->json('results'));
        } catch (Throwable) {
            return json_decode(file_get_contents(storage_path('app/pokemon-backup.json')), true) ?? [];
        }
    }
}