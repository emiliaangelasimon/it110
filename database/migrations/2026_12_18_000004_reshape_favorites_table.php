<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * A favorite is now only "this user likes this Pokémon". The name comes from PokéAPI and the note has
 * its own table, so nothing a user wrote is lost: every existing favorite note moves to `pokemon_notes`
 * before the two old columns are dropped.
 *
 * `down()` is best effort: a note goes back onto a favorite only if that Pokémon is still a favorite,
 * and `pokemon_name` comes back empty. Notes for Pokémon that were never favorites stay only in
 * `pokemon_notes`, which the earlier migration's `down()` drops.
 */
return new class extends Migration
{
    public function up(): void
    {
        DB::table('favorites')
            ->whereNotNull('note')
            ->where('note', '!=', '')
            ->orderBy('id')
            ->chunkById(200, function ($favorites): void {
                foreach ($favorites as $favorite) {
                    DB::table('pokemon_notes')->insertOrIgnore([
                        'user_id' => $favorite->user_id,
                        'pokemon_id' => $favorite->pokemon_id,
                        'body' => $favorite->note,
                        'created_at' => $favorite->created_at,
                        'updated_at' => $favorite->updated_at,
                    ]);
                }
            });

        Schema::table('favorites', function (Blueprint $table) {
            $table->dropColumn(['pokemon_name', 'note']);
        });
    }

    public function down(): void
    {
        Schema::table('favorites', function (Blueprint $table) {
            $table->string('pokemon_name')->default('');
            $table->text('note')->nullable();
        });

        DB::table('pokemon_notes')->orderBy('id')->chunkById(200, function ($notes): void {
            foreach ($notes as $note) {
                DB::table('favorites')
                    ->where('user_id', $note->user_id)
                    ->where('pokemon_id', $note->pokemon_id)
                    ->update(['note' => $note->body]);
            }
        });
    }
};
