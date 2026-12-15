<?php

namespace App\Http\Controllers;

use App\Models\PendingRegistration;
use App\Models\User;
use Illuminate\Auth\Events\Verified;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class VerifyEmailCodeController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'code' => ['required', 'digits:6'],
        ]);

        $user = $request->user();

        if ($user instanceof User) {
            return $this->verifyAuthenticatedUser($request, $user, $validated['code']);
        }

        return $this->verifyPendingRegistration($request, $validated['code']);
    }

    private function verifyAuthenticatedUser(Request $request, User $user, string $code): RedirectResponse
    {
        if ($user->hasVerifiedEmail()) {
            return redirect()->intended(route('dashboard'));
        }

        if (! $user->verifyEmailVerificationCode($code)) {
            throw ValidationException::withMessages([
                'code' => 'The verification code is invalid or expired.',
            ]);
        }

        event(new Verified($user));

        return redirect()->intended(route('dashboard'));
    }

    private function verifyPendingRegistration(Request $request, string $code): RedirectResponse
    {
        $email = $request->session()->get('pending_registration_email');

        if (! is_string($email)) {
            throw ValidationException::withMessages([
                'code' => 'The registration session has expired. Please register again.',
            ]);
        }

        $pending = PendingRegistration::where('email', $email)->first();

        if (! $pending) {
            $request->session()->forget('pending_registration_email');

            throw ValidationException::withMessages([
                'code' => 'The registration session has expired. Please register again.',
            ]);
        }

        try {
            $user = DB::transaction(function () use ($pending, $code): User {
                $pending = PendingRegistration::whereKey($pending->id)
                    ->lockForUpdate()
                    ->firstOrFail();

                if (! $pending->verifyCode($code)) {
                    throw ValidationException::withMessages([
                        'code' => 'The verification code is invalid or expired.',
                    ]);
                }

                if (User::where('normalized_email', $pending->normalized_email)->exists()) {
                    throw ValidationException::withMessages([
                        'code' => 'This Gmail address is already registered.',
                    ]);
                }

                $user = User::forceCreate([
                    'name' => $pending->name,
                    'email' => $pending->email,
                    'normalized_email' => $pending->normalized_email,
                    'password' => $pending->password,
                    'email_verified_at' => now(),
                ]);

                $pending->delete();

                return $user;
            });
        } catch (UniqueConstraintViolationException) {
            throw ValidationException::withMessages([
                'code' => 'This Gmail address is already registered.',
            ]);
        }

        Auth::guard(config('fortify.guard'))->login($user);
        $request->session()->regenerate();
        $request->session()->forget('pending_registration_email');
        event(new Verified($user));

        return redirect()->intended(route('dashboard'));
    }
}
