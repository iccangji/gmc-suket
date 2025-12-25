<?php

namespace App\Http\Requests;

use App\Models\Template;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SuketUpdateRequest extends FormRequest
{
    public function authorize()
    {
        return true; // atau cek role jika perlu
    }

    public function rules()
    {
        return [
            'template_id'   => ['required', 'exists:templates,id'],
            'use_footer'    => ['boolean'],
            'token'         => ['required'],
        ];
    }

    public function messages()
    {
        return [
            'template_id.required'    => 'Template wajib dipilih.',
            'token.required'          => 'Token wajib diisi.',
        ];
    }

    /**
     * Buat aturan dinamis berdasarkan template_variables
     * agar setiap variable punya validasi sesuai jenis
     */
    public function withValidator($validator)
    {
        $validator->after(function ($validator) {
            $this->validateDynamicVariables($validator);
        });
    }

    /**
     * Validasi setiap variable dinamis sesuai tipe:
     * - date
     * - choice
     * - short_text
     * - long_text
     */
    private function validateDynamicVariables($validator)
    {
        $template = Template::with('variables')->find($this->template_id);

        if (!$template) {
            return;
        }

        foreach ($template->variables as $variable) {
            $key = $variable->key;
            $type = $variable->type;

            // Jika tidak ada di request maka invalid
            if (!array_key_exists($key, $this->data)) {
                $validator->errors()->add("data.$key", "Field {$variable->label} wajib diisi.");
                continue;
            }

            $value = $this->data[$key];

            switch ($type) {
                case 'document_number':
                    break;

                case 'date':
                    if (!is_string($value)) {
                        $validator->errors()->add("data.$key", "{$variable->label} harus valid.");
                    }
                    break;

                case 'choice':
                    if (!is_string($value)) {
                        $validator->errors()->add("data.$key", "{$variable->label} harus diisi.");
                    }
                    break;

                case 'short_text':
                    if (strlen($value) > 255) {
                        $validator->errors()->add("data.$key", "{$variable->label} maksimal 255 karakter.");
                    } else if (!is_string($value)) {
                        $validator->errors()->add("data.$key", "{$variable->label} harus diisi.");
                    }
                    break;

                case 'long_text':
                    if (!is_string($value)) {
                        $validator->errors()->add("data.$key", "{$variable->label} harus diisi.");
                    }
                    break;

                case 'authority':
                    if (!is_numeric($value)) {
                        $validator->errors()->add("data.$key", "{$variable->label} harus dipilih.");
                    }
                    break;

                case 'qr':
                    break;

                default:
                    $validator->errors()->add("data.$key", "Tipe field tidak valid.");
            }
        }
    }
}
