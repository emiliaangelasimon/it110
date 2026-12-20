<?php

use App\Support\EmailNormalizer;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('normalized_email')->nullable()->unique();
        });

        DB::table('users')->orderBy('id')->chunkById(100, function ($users): void {
            foreach ($users as $user) {
                DB::table('users')
                    ->where('id', $user->id)
                    ->update(['normalized_email' => EmailNormalizer::normalize($user->email)]);
            }
        });

        Schema::table('users', function (Blueprint $table) {
            $table->string('normalized_email')->nullable(false)->change();
        });

        Schema::create('pending_registrations', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->string('normalized_email')->unique();
            $table->string('password');
            $table->string('email_verification_code')->nullable();
            $table->timestamp('email_verification_code_expires_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pending_registrations');

        Schema::table('users', function (Blueprint $table) {
            $table->dropUnique(['normalized_email']);
            $table->dropColumn('normalized_email');
        });
    }
};
