<?php

namespace App\Support;

use Illuminate\Support\Str;

class EmailNormalizer
{
    public static function normalize(string $email): string
    {
        $email = Str::lower(trim($email));

        if (! str_contains($email, '@')) {
            return $email;
        }

        [$localPart, $domain] = explode('@', $email, 2);

        if ($domain === 'googlemail.com') {
            $domain = 'gmail.com';
        }

        if ($domain === 'gmail.com') {
            $localPart = Str::before($localPart, '+');
            $localPart = str_replace('.', '', $localPart);
        }

        return $localPart.'@'.$domain;
    }
}
