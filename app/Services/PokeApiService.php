<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class PokeApiService
{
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

            return [
                'total' => $data['count'],
                'results' => $data['results'],
            ];
        });
    }
}