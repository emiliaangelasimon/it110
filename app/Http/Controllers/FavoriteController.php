<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreFavoriteRequest;
use App\Http\Requests\UpdateFavoriteRequest;
use App\Models\Favorite;
use App\Services\PokeApiService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class FavoriteController extends Controller
{
    public function index(Request $request, PokeApiService $pokeApi): Response
    {
        return Inertia::render('favorites/index', [
            'favorites' => $request->user()
                ->favorites()
                ->latest()
                ->get()
                ->each(fn ($favorite) => $favorite->setAttribute(
                    'available',
                    $pokeApi->exists($favorite->pokemon_id)
                )),
        ]);
    }

    public function store(StoreFavoriteRequest $request): RedirectResponse
    {
        $request->user()->favorites()->create($request->validated());

        return back();
    }

    public function update(UpdateFavoriteRequest $request, Favorite $favorite): RedirectResponse
    {
        Gate::authorize('update', $favorite);

        $favorite->update($request->validated());

        return back();
    }

    public function destroy(Favorite $favorite): RedirectResponse
    {
        Gate::authorize('delete', $favorite);

        $favorite->delete();

        return back();
    }
}
