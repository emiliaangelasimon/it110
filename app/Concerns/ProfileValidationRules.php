<?php

namespace App\Concerns;

use App\Models\User;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Unique;

trait ProfileValidationRules
{
    /**
     * Get the validation rules used to validate user profiles.
     *
     * @return array<string, array<int, Unique|ValidationRule|array<mixed>|string>>
     */
    protected function profileRules(?int $userId = null): array
    {
        return [
            'name' => $this->nameRules(),
            'email' => $this->emailRules($userId),
            'normalized_email' => $this->normalizedEmailRules($userId),
        ];
    }

    /**
     * What a person reads when an address is taken. `normalized_email` is an internal field, so its
     * "has already been taken" is worded as the email address problem it is (Gmail dots and +tags
     * all reach the same inbox).
     *
     * @return array<string, string>
     */
    protected function profileMessages(): array
    {
        return [
            'normalized_email.unique' => __('An account with this email address already exists.'),
        ];
    }

    /**
     * @return array<int, Unique|ValidationRule|array<mixed>|string>
     */
    protected function normalizedEmailRules(?int $userId = null): array
    {
        return [
            'required',
            'string',
            $userId === null
                ? Rule::unique(User::class, 'normalized_email')
                : Rule::unique(User::class, 'normalized_email')->ignore($userId),
        ];
    }

    /**
     * Get the validation rules used to validate user names.
     *
     * @return array<int, Unique|ValidationRule|array<mixed>|string>
     */
    protected function nameRules(): array
    {
        return ['required', 'string', 'max:255'];
    }

    /**
     * Get the validation rules used to validate user emails.
     *
     * @return array<int, Unique|ValidationRule|array<mixed>|string>
     */
    protected function emailRules(?int $userId = null): array
    {
        return [
            'required',
            'string',
            'email',
            'max:255',
            $userId === null
                ? Rule::unique(User::class)
                : Rule::unique(User::class)->ignore($userId),
        ];
    }
}
