<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class AuthorityUpdateRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'name'           => ['required', 'string'],
            'position'       => ['required', 'string'],
            'number_id'      => ['required', 'string'],
            'number_id_type' => ['required', 'string'],
            'signature_image' => ['required', 'image', 'max:2048'],
            'token'          => ['required']
        ];
    }

    public function messages()
    {
        return [
            'name' => 'Nama wajib diisi',
            'position' => 'Posisi wajib diisi',
            'number_id' => 'Nomor Identitas wajib diisi',
            'number_id_type' => 'Tipe Nomor wajib diisi',
            'signature_image.required' => 'Tanda tangan wajib diisi',
            'signature_image.image' => 'Tanda tangan tidak valid',
            'signature_image.max' => 'Foto tanda tangan maksimal 2MB',
            'token.required' => 'Token wajib diisi'
        ];
    }
}
