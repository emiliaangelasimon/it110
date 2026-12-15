<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreFavoriteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'pokemon_id' => [
                'required',
                'integer',
                'min:1',
                Rule::unique('favorites')->where('user_id', $this->user()->id),
            ],
            'pokemon_name' => ['required', 'string', 'max:255'],
            'note' => ['nullable', 'string', 'max:500'],
        ];
    }

    public function messages(): array
    {
        return [
            'pokemon_id.unique' => 'This Pokémon is already in your favorites.',
        ];
    }
}
