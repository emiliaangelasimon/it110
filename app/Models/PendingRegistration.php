<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;

/**
 * @property int $id
 * @property string $name
 * @property string $email
 * @property string $normalized_email
 * @property string $password
 * @property string|null $email_verification_code
 * @property Carbon|null $email_verification_code_expires_at
 */
#[Fillable(['name', 'email', 'normalized_email', 'password', 'email_verification_code', 'email_verification_code_expires_at'])]
#[Hidden(['password', 'email_verification_code'])]
class PendingRegistration extends Model
{
    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'password' => 'hashed',
            'email_verification_code_expires_at' => 'datetime',
        ];
    }

    public function setVerificationCode(string $code): void
    {
        $this->forceFill([
            'email_verification_code' => Hash::make($code),
            'email_verification_code_expires_at' => now()->addMinutes(10),
        ]);
    }

    public function verifyCode(string $code): bool
    {
        return (bool) $this->email_verification_code
            && $this->email_verification_code_expires_at
            && ! $this->email_verification_code_expires_at->isPast()
            && Hash::check($code, $this->email_verification_code);
    }
}
