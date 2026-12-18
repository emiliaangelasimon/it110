<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Sign-up is the standard Fortify flow again (register, then you are signed in), so the two-stage
 * "pending registration + emailed code" tables and columns are no longer used. Only unfinished
 * sign-ups and leftover code hashes are removed; users and their data are untouched.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::dropIfExists('pending_registrations');

        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['email_verification_code', 'email_verification_code_expires_at']);
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('email_verification_code')->nullable();
            $table->timestamp('email_verification_code_expires_at')->nullable();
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
};
