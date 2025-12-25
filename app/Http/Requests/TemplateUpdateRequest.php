<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class TemplateUpdateRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'name'         => ['required', 'string', 'max:255'],
            'html_content' => ['required', 'string'],
            'delta' => ['required', 'string'],
            'variables'    => ['array'],
            'token'         => ['required'],
        ];
    }

    public function messages()
    {
        return [
            'name.required'         => 'Nama template wajib diisi.',
            'html_content.required' => 'Isi HTML template wajib diisi.',
            'delta.required'        => 'Isi HTML template wajib diisi.',
            'token.required'        => 'Token wajib diisi.',
        ];
    }
}
