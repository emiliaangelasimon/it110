<?php

namespace Tests\Feature\Auth;

use App\Models\PendingRegistration;
use App\Models\User;
use App\Notifications\VerifyEmailCode;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;
use Laravel\Fortify\Features;
use Tests\TestCase;

class RegistrationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->skipUnlessFortifyHas(Features::registration());
    }

    public function test_registration_screen_can_be_rendered()
    {
        $response = $this->get(route('register'));

        $response->assertOk();
    }

    public function test_new_users_are_created_only_after_code_verification()
    {
        Notification::fake();
        $code = null;

        $response = $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'test@gmail.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        $response->assertRedirect(route('register.verify'));
        $this->assertGuest();
        $this->assertDatabaseHas('pending_registrations', [
            'email' => 'test@gmail.com',
            'normalized_email' => 'test@gmail.com',
        ]);
        $this->assertDatabaseMissing('users', ['email' => 'test@gmail.com']);

        Notification::assertSentOnDemand(
            VerifyEmailCode::class,
            function (VerifyEmailCode $notification) use (&$code): bool {
                $code = $notification->code;

                return true;
            },
        );

        $this->post(route('verification.code'), ['code' => $code])
            ->assertRedirect(route('dashboard', absolute: false));

        $this->assertAuthenticated();
        $this->assertDatabaseHas('users', [
            'email' => 'test@gmail.com',
            'normalized_email' => 'test@gmail.com',
        ]);
        $this->assertDatabaseMissing('pending_registrations', [
            'email' => 'test@gmail.com',
        ]);

        $user = User::where('email', 'test@gmail.com')->firstOrFail();
        $this->assertTrue(Hash::check('password', $user->password));
        $this->assertTrue($user->hasVerifiedEmail());
    }

    public function test_existing_gmail_address_does_not_receive_a_code(): void
    {
        Notification::fake();

        User::factory()->create([
            'email' => 'test@gmail.com',
            'normalized_email' => 'test@gmail.com',
        ]);

        $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'test@gmail.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ])
            ->assertSessionHasErrors('email');

        Notification::assertNothingSent();
        $this->assertDatabaseMissing('pending_registrations', [
            'email' => 'test@gmail.com',
        ]);
    }

    public function test_normalized_gmail_alias_cannot_be_registered_twice(): void
    {
        Notification::fake();

        User::factory()->create([
            'email' => 'test.user@gmail.com',
            'normalized_email' => 'testuser@gmail.com',
        ]);

        $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'testuser+tag@gmail.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ])
            ->assertSessionHasErrors('normalized_email');

        Notification::assertNothingSent();
    }

    public function test_non_gmail_address_is_rejected(): void
    {
        Notification::fake();

        $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ])
            ->assertSessionHasErrors('email');

        Notification::assertNothingSent();
    }

    public function test_empty_registration_fields_are_rejected(): void
    {
        Notification::fake();

        $this->post(route('register.store'), [])
            ->assertSessionHasErrors(['name', 'email', 'password']);

        Notification::assertNothingSent();
        $this->assertDatabaseCount('pending_registrations', 0);
    }

    public function test_pending_registration_is_not_replaced_by_a_second_request(): void
    {
        Notification::fake();

        $data = [
            'name' => 'Test User',
            'email' => 'test@gmail.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ];

        $this->post(route('register.store'), $data)
            ->assertRedirect(route('register.verify'));

        $this->post(route('register.store'), $data)
            ->assertSessionHasErrors('email');

        Notification::assertSentOnDemandTimes(VerifyEmailCode::class, 1);
        $this->assertSame(1, PendingRegistration::where('email', 'test@gmail.com')->count());
    }

    public function test_invalid_code_does_not_create_a_user(): void
    {
        Notification::fake();
        $code = null;

        $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'test@gmail.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        Notification::assertSentOnDemand(
            VerifyEmailCode::class,
            function (VerifyEmailCode $notification) use (&$code): bool {
                $code = $notification->code;

                return true;
            },
        );

        $this->post(route('verification.code'), [
            'code' => $code === '000000' ? '111111' : '000000',
        ])
            ->assertSessionHasErrors('code');

        $this->assertGuest();
        $this->assertDatabaseMissing('users', ['email' => 'test@gmail.com']);
    }

    public function test_expired_code_does_not_create_a_user(): void
    {
        Notification::fake();
        $code = null;

        $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'test@gmail.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        Notification::assertSentOnDemand(
            VerifyEmailCode::class,
            function (VerifyEmailCode $notification) use (&$code): bool {
                $code = $notification->code;

                return true;
            },
        );

        PendingRegistration::where('email', 'test@gmail.com')
            ->update(['email_verification_code_expires_at' => now()->subMinute()]);

        $this->post(route('verification.code'), ['code' => $code])
            ->assertSessionHasErrors('code');

        $this->assertGuest();
        $this->assertDatabaseMissing('users', ['email' => 'test@gmail.com']);
    }
}
