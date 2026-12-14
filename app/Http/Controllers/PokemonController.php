<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;

class PokemonController extends Controller
{
    public function index()
    {
        $page = request('page', 1);
        $limit = 20;
        $offset = ($page - 1) * $limit;

        $data = Cache::remember("pokemon.list.$page", now()->addHours(24), function () use ($limit, $offset) {
            $response = Http::timeout(10)->get('https://pokeapi.co/api/v2/pokemon', [
                'limit' => $limit,
                'offset' => $offset,
            ]);

            return $response->successful() ? $response->json() : null;
        });

        return Inertia::render('pokemon/index', [
            'pokemon' => $data['results'] ?? [],
            'total' => $data['count'] ?? 0,
            'page' => (int) $page,
            'error' => $data === null ? 'Could not load Pokémon right now.' : null,
        ]);
    }
}