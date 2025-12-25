<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SuketDocument extends Model
{
    use HasFactory;

    protected $fillable = [
        'template_id',
        'document_number',
        'user_id',
        'data',
        'use_footer',
        'unique_number',
        'qr_code_path',
        'pdf_path',
    ];

    protected $casts = [
        'data' => 'array',
    ];

    public function template()
    {
        return $this->belongsTo(Template::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
