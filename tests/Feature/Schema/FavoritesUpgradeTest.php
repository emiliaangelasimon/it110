<?php

use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

// What an existing install looks like before this version: favorites carried the Pokémon's name and a
// note. Upgrading must keep every favorite and every note a person wrote.
function rollBackToFirstVersion($test): void
{
    $test->artisan('migrate:rollback', ['--step' => 2])->assertSuccessful();

    expect(Schema::hasColumns('favorites', ['pokemon_name', 'note']))->toBeTrue();
}

test('upgrading keeps every favorite and moves favorite notes into pokemon_notes', function () {
    rollBackToFirstVersion($this);

    $user = User::factory()->create();
    $now = now()->toDateTimeString();
    DB::table('favorites')->insert([
        ['user_id' => $user->id, 'pokemon_id' => 25, 'pokemon_name' => 'pikachu', 'note' => 'Caught near Viridian Forest.', 'created_at' => $now, 'updated_at' => $now],
        ['user_id' => $user->id, 'pokemon_id' => 1, 'pokemon_name' => 'bulbasaur', 'note' => null, 'created_at' => $now, 'updated_at' => $now],
        ['user_id' => $user->id, 'pokemon_id' => 4, 'pokemon_name' => 'charmander', 'note' => '', 'created_at' => $now, 'updated_at' => $now],
        ['user_id' => $user->id, 'pokemon_id' => 10080, 'pokemon_name' => 'pikachu-rock-star', 'note' => 'An alternate form.', 'created_at' => $now, 'updated_at' => $now],
    ]);

    $this->artisan('migrate')->assertSuccessful();

    expect(Schema::hasColumn('favorites', 'note'))->toBeFalse()
        ->and(Schema::hasColumn('favorites', 'pokemon_name'))->toBeFalse()
        ->and(DB::table('favorites')->where('user_id', $user->id)->orderBy('pokemon_id')->pluck('pokemon_id')->map(fn ($id) => (int) $id)->all())
        ->toBe([1, 4, 25, 10080])
        ->and(DB::table('pokemon_notes')->where('user_id', $user->id)->orderBy('pokemon_id')->pluck('body', 'pokemon_id')->all())
        ->toBe([25 => 'Caught near Viridian Forest.', 10080 => 'An alternate form.']);
});

test('upgrading never overwrites a note that already exists in pokemon_notes', function () {
    rollBackToFirstVersion($this);

    $user = User::factory()->create();
    $now = now()->toDateTimeString();
    DB::table('favorites')->insert([
        'user_id' => $user->id, 'pokemon_id' => 25, 'pokemon_name' => 'pikachu', 'note' => 'The old favorite note.', 'created_at' => $now, 'updated_at' => $now,
    ]);
    DB::table('pokemon_notes')->insert([
        'user_id' => $user->id, 'pokemon_id' => 25, 'body' => 'The newer note.', 'created_at' => $now, 'updated_at' => $now,
    ]);

    $this->artisan('migrate')->assertSuccessful();

    expect(DB::table('pokemon_notes')->where('user_id', $user->id)->pluck('body')->all())->toBe(['The newer note.']);
});

test('upgrading also removes the unfinished email-code sign-up leftovers without touching users', function () {
    $this->artisan('migrate:rollback', ['--step' => 1])->assertSuccessful();

    expect(Schema::hasTable('pending_registrations'))->toBeTrue()
        ->and(Schema::hasColumn('users', 'email_verification_code'))->toBeTrue();

    $user = User::factory()->create();

    $this->artisan('migrate')->assertSuccessful();

    expect(Schema::hasTable('pending_registrations'))->toBeFalse()
        ->and(Schema::hasColumn('users', 'email_verification_code'))->toBeFalse()
        ->and(User::whereKey($user->id)->exists())->toBeTrue();
});
