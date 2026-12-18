<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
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

    public function test_new_users_can_register_and_are_signed_in_straight_away()
    {
        $response = $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        $this->assertAuthenticated();
        $response->assertRedirect(route('pokedex.index', absolute: false));

        $user = User::where('email', 'test@example.com')->firstOrFail();
        $this->assertSame('test@example.com', $user->normalized_email);
        $this->assertTrue(Hash::check('password', $user->password));
    }

    public function test_the_normalized_email_is_stored_for_gmail_aliases()
    {
        $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'Test.User+pokedex@gmail.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        $this->assertDatabaseHas('users', [
            // Fortify lowercases the address it stores; the alias-proof copy drops dots and +tags.
            'email' => 'test.user+pokedex@gmail.com',
            'normalized_email' => 'testuser@gmail.com',
        ]);
    }

    public function test_an_address_that_is_already_registered_is_rejected()
    {
        User::factory()->create([
            'email' => 'test@gmail.com',
            'normalized_email' => 'test@gmail.com',
        ]);

        $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'test@gmail.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ])->assertSessionHasErrors('email');

        $this->assertGuest();
        $this->assertSame(1, User::where('normalized_email', 'test@gmail.com')->count());
    }

    public function test_a_gmail_alias_of_an_existing_account_cannot_be_registered()
    {
        User::factory()->create([
            'email' => 'test.user@gmail.com',
            'normalized_email' => 'testuser@gmail.com',
        ]);

        $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'testuser+tag@gmail.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ])->assertSessionHasErrors(['normalized_email' => 'An account with this email address already exists.']);

        $this->assertGuest();
        $this->assertDatabaseMissing('users', ['email' => 'testuser+tag@gmail.com']);
    }

    public function test_empty_registration_fields_are_rejected()
    {
        $this->post(route('register.store'), [])
            ->assertSessionHasErrors(['name', 'email', 'password']);

        $this->assertGuest();
        $this->assertDatabaseCount('users', 0);
    }

    public function test_a_mismatched_password_confirmation_is_rejected()
    {
        $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'different',
        ])->assertSessionHasErrors('password');

        $this->assertGuest();
    }
}
