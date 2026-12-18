<?php

namespace App\Actions\Fortify;

use App\Concerns\PasswordValidationRules;
use App\Concerns\ProfileValidationRules;
use App\Models\User;
use App\Support\EmailNormalizer;
use Illuminate\Support\Facades\Validator;
use Laravel\Fortify\Contracts\CreatesNewUsers;

class CreateNewUser implements CreatesNewUsers
{
    use PasswordValidationRules, ProfileValidationRules;

    /**
     * Validate and create a newly registered user.
     *
     * @param  array<string, string>  $input
     */
    public function create(array $input): User
    {
        $input['normalized_email'] = is_string($input['email'] ?? null)
            ? EmailNormalizer::normalize($input['email'])
            : '';

        Validator::make($input, [
            ...$this->profileRules(),
            'password' => $this->passwordRules(),
        ], $this->profileMessages())->validate();

        return User::forceCreate([
            'name' => $input['name'],
            'email' => $input['email'],
            'normalized_email' => $input['normalized_email'],
            'password' => $input['password'],
        ]);
    }
}
