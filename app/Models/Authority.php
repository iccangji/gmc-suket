<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Authority extends Model
{
    protected $fillable = [
        'name',
        'position',
        'signature_image_path',
        'number_id',
        'number_id_type'
    ];
}
