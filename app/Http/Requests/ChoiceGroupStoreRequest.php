<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ChoiceGroupStoreRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'key'   => ['required', 'string', Rule::unique('choice_groups', 'key')],
            'label' => ['required', 'string'],
            'items' => ['required', 'array']
        ];
    }

    public function messages()
    {
        return [
            'key.required'   => 'Key wajib diisi',
            'key.unique' => 'Key  harus unik dan tidak boleh sama dengan key lainnya',
            'label' => 'Label wajib diisi',
            'items' => 'Pilihan wajib diisi',
        ];
    }
}
