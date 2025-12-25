<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UserStoreRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'username' => [
                'required',
                Rule::unique('users'),
                'regex:/^[a-zA-Z0-9_]+$/'
            ],
            'name' => ['required'],
            'phone' => ['required', 'string'],
            'password' => ['required', 'min:6'],
            'photo' => ['nullable', 'image', 'max:2048'],
            'token' => ['required']
        ];
    }

    public function messages()
    {
        return [
            'username.required' => 'Username wajib diisi',
            'username.unique' => 'Username wajib unik',
            'username.regex' => 'Username harus berupa angka, huruf, atau underscore',
            'name' => 'Nama wajib diisi',
            'phone' => 'Nomor HP wajib diisi',
            'password.min' => 'Password harus minimal 6 karakter',
            'password.required' => 'Password wajib diisi',
            'photo.image' => 'Foto tidak valid',
            'photo.max' => 'Foto profil maksimal 2MB',
            'token.required' => 'Token wajib diisi',
        ];
    }
}
