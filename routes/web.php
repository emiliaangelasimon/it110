<?php

use App\Http\Controllers\FavoriteController;
use App\Http\Controllers\PendingRegistrationController;
use App\Http\Controllers\PokemonController;
use App\Http\Controllers\VerifyEmailCodeController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::get('register', [PendingRegistrationController::class, 'create'])
    ->middleware('guest')
    ->name('register');

Route::post('register', [PendingRegistrationController::class, 'store'])
    ->middleware(['guest', 'throttle:6,1'])
    ->name('register.store');

Route::get('register/verify', [PendingRegistrationController::class, 'verify'])
    ->middleware('guest')
    ->name('register.verify');

Route::post('register/resend', [PendingRegistrationController::class, 'resend'])
    ->middleware(['guest', 'throttle:6,1'])
    ->name('register.resend');

Route::post('email/verification-code', [VerifyEmailCodeController::class, 'store'])
    ->middleware('throttle:6,1')
    ->name('verification.code');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('favorites', [FavoriteController::class, 'index'])->name('favorites.index');
    Route::post('favorites', [FavoriteController::class, 'store'])->name('favorites.store');
    Route::patch('favorites/{favorite}', [FavoriteController::class, 'update'])->name('favorites.update');
    Route::delete('favorites/{favorite}', [FavoriteController::class, 'destroy'])->name('favorites.destroy');
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('pokemon', [PokemonController::class, 'index'])->name('pokemon.index');
    Route::get('chapters/{generation}', [PokemonController::class, 'chapter'])->whereNumber('generation')->where('generation', '[1-9]')->name('pokemon.chapter');
});
