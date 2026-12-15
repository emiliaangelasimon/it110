<?php

namespace App\Http\Controllers;

use App\Concerns\PasswordValidationRules;
use App\Models\PendingRegistration;
use App\Models\User;
use App\Notifications\VerifyEmailCode;
use App\Support\EmailNormalizer;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;

class PendingRegistrationController extends Controller
{
    use PasswordValidationRules;

    public function create(): Response
    {
        return Inertia::render('auth/register', [
            'passwordRules' => Password::defaults()->toPasswordRulesString(),
        ]);
    }

    public function verify(Request $request): Response|RedirectResponse
    {
        $email = $request->session()->get('pending_registration_email');

        if (! is_string($email)) {
            return redirect()->route('register');
        }

        if (! PendingRegistration::where('email', $email)->exists()) {
            $request->session()->forget('pending_registration_email');

            return redirect()->route('register');
        }

        return Inertia::render('auth/verify-email', [
            'status' => $request->session()->get('status'),
            'pendingEmail' => $email,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $emailInput = $request->input('email');
        $email = is_string($emailInput)
            ? strtolower(trim($emailInput))
            : '';
        $normalizedEmail = EmailNormalizer::normalize($email);

        $request->merge([
            'email' => $email,
            'normalized_email' => $normalizedEmail,
        ]);

        $validated = Validator::make($request->all(), [
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'string',
                Rule::email()->strict(),
                'ends_with:@gmail.com,@googlemail.com',
                Rule::unique(User::class, 'email'),
                Rule::unique(PendingRegistration::class, 'email'),
            ],
            'normalized_email' => [
                'required',
                'string',
                Rule::unique(User::class, 'normalized_email'),
                Rule::unique(PendingRegistration::class, 'normalized_email'),
            ],
            'password' => $this->passwordRules(),
        ], [
            'email.unique' => 'This Gmail address is already registered or has a pending verification.',
            'normalized_email.unique' => 'This Gmail address is already registered or has a pending verification.',
            'email.ends_with' => 'Please enter a valid Gmail address.',
        ], [
            'normalized_email' => 'email',
        ])->validate();

        try {
            $pending = PendingRegistration::create([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'normalized_email' => $validated['normalized_email'],
                'password' => Hash::make($validated['password']),
            ]);
        } catch (UniqueConstraintViolationException) {
            throw ValidationException::withMessages([
                'email' => 'This Gmail address is already registered or has a pending verification.',
            ]);
        }

        $this->sendVerificationCode($pending);

        $request->session()->put('pending_registration_email', $pending->email);

        return redirect()->route('register.verify')
            ->with('status', 'verification-link-sent');
    }

    public function resend(Request $request): RedirectResponse
    {
        $email = $request->session()->get('pending_registration_email');

        if (! is_string($email)) {
            return redirect()->route('register');
        }

        $pending = PendingRegistration::where('email', $email)->first();

        if (! $pending) {
            $request->session()->forget('pending_registration_email');

            return redirect()->route('register');
        }

        if (User::where('normalized_email', $pending->normalized_email)->exists()) {
            $pending->delete();
            $request->session()->forget('pending_registration_email');

            throw ValidationException::withMessages([
                'email' => 'This Gmail address is already registered.',
            ]);
        }

        $this->sendVerificationCode($pending);

        return redirect()->route('register.verify')
            ->with('status', 'verification-link-sent');
    }

    private function sendVerificationCode(PendingRegistration $pending): void
    {
        $code = str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);
        $pending->setVerificationCode($code);
        $pending->save();

        try {
            Notification::route('mail', $pending->email)
                ->notify(new VerifyEmailCode($code));
        } catch (TransportExceptionInterface) {
            $pending->delete();

            throw ValidationException::withMessages([
                'email' => 'Unable to send the verification code. Please try again.',
            ]);
        }
    }
}
