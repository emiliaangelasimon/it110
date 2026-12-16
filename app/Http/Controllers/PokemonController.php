<?php

namespace App\Http\Controllers;

use App\Services\PokeApiService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class PokemonController extends Controller
{
    private const PER_PAGE = 20;

    public function index(Request $request, PokeApiService $pokeApi): Response
    {
        $page = max(1, (int) $request->query('page', 1));
        $fromBackup = false;

        try {
            $data = $pokeApi->list($page, self::PER_PAGE);
        } catch (Throwable $e) {
            Log::warning('PokeAPI request failed: ' . $e->getMessage());
            $data = $this->backupData($page, self::PER_PAGE);
            $fromBackup = true;
        }

        return Inertia::render('pokemon/index', [
            'pokemon' => $data['results'],
            'pagination' => [
                'page' => $page,
                'perPage' => self::PER_PAGE,
                'total' => $data['total'],
                'lastPage' => max(1, (int) ceil($data['total'] / self::PER_PAGE)),
            ],
            'favoriteIds' => $request->user()->favorites()->pluck('pokemon_id'),
            'fromBackup' => $fromBackup,
        ]);
    }
    public function chapter(int $generation, PokeApiService $pokeApi): Response
    {
        return Inertia::render('pokemon/chapter', [
            'generation' => $generation,
            'pokemon' => $pokeApi->generation($generation),
        ]);
    }
        public function show(int $id, PokeApiService $pokeApi): \Illuminate\Http\JsonResponse
    {
        abort_unless($id >= 1 && $id <= 1025, 404);

        return response()->json($pokeApi->detailsWithFallback($id));
    }
    private function backupData(int $page, int $perPage): array
    {
        $path = storage_path('app/pokemon-backup.json');
        $all = file_exists($path)
            ? (json_decode(file_get_contents($path), true) ?? [])
            : [];

        return [
            'total' => count($all),
            'results' => array_slice($all, ($page - 1) * $perPage, $perPage),
        ];

        }
}