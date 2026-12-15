<?php

namespace Tests\Feature;

use App\Models\Favorite;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class FavoriteTest extends TestCase
{
    use RefreshDatabase;

    private function makeFavorite(User $user, int $pokemonId = 25, string $name = 'pikachu'): Favorite
    {
        return $user->favorites()->create([
            'pokemon_id' => $pokemonId,
            'pokemon_name' => $name,
            'note' => 'original note',
        ]);
    }

    public function test_guests_are_redirected_to_login(): void
    {
        $this->get(route('favorites.index'))->assertRedirect(route('login'));
    }

    public function test_user_can_read_their_favorites(): void
    {
        Http::fake([
            '*' => Http::response([], 503),
        ]);

        $user = User::factory()->create();
        $this->makeFavorite($user);

        $this->actingAs($user)
            ->get(route('favorites.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('favorites/index')
                ->has('favorites', 1)
                ->where('favorites.0.pokemon_name', 'pikachu')
                ->where('favorites.0.available', true));
    }

    public function test_user_can_add_a_favorite(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->post(route('favorites.store'), [
                'pokemon_id' => 25,
                'pokemon_name' => 'pikachu',
                'note' => 'my favorite',
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('favorites', [
            'user_id' => $user->id,
            'pokemon_id' => 25,
        ]);
    }

    public function test_user_cannot_favorite_the_same_pokemon_twice(): void
    {
        $user = User::factory()->create();
        $this->makeFavorite($user);

        $this->actingAs($user)
            ->post(route('favorites.store'), [
                'pokemon_id' => 25,
                'pokemon_name' => 'pikachu',
            ])
            ->assertSessionHasErrors('pokemon_id');

        $this->assertSame(1, $user->favorites()->count());
    }

    public function test_note_longer_than_500_characters_is_rejected(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->post(route('favorites.store'), [
                'pokemon_id' => 25,
                'pokemon_name' => 'pikachu',
                'note' => str_repeat('a', 501),
            ])
            ->assertSessionHasErrors('note');
    }

    public function test_user_can_update_their_own_note(): void
    {
        $user = User::factory()->create();
        $favorite = $this->makeFavorite($user);

        $this->actingAs($user)
            ->patch(route('favorites.update', $favorite), ['note' => 'updated note'])
            ->assertRedirect();

        $this->assertSame('updated note', $favorite->fresh()->note);
    }

    public function test_user_cannot_update_another_users_favorite(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();
        $favorite = $this->makeFavorite($owner);

        $this->actingAs($other)
            ->patch(route('favorites.update', $favorite), ['note' => 'hacked'])
            ->assertForbidden();

        $this->assertSame('original note', $favorite->fresh()->note);
    }

    public function test_user_can_delete_their_own_favorite(): void
    {
        $user = User::factory()->create();
        $favorite = $this->makeFavorite($user);

        $this->actingAs($user)
            ->delete(route('favorites.destroy', $favorite))
            ->assertRedirect();

        $this->assertDatabaseMissing('favorites', ['id' => $favorite->id]);
    }

    public function test_user_cannot_delete_another_users_favorite(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();
        $favorite = $this->makeFavorite($owner);

        $this->actingAs($other)
            ->delete(route('favorites.destroy', $favorite))
            ->assertForbidden();

        $this->assertDatabaseHas('favorites', ['id' => $favorite->id]);
    }
}
