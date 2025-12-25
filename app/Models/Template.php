<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Template extends Model
{
    protected $fillable = [
        'name',
        'html_content',
        'delta'
    ];

    public function variables()
    {
        return $this->hasMany(TemplateVariable::class)->orderBy('sort_order');
    }
}
