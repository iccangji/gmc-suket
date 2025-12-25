<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChoiceGroup extends Model
{
    protected $fillable = [
        'key',
        'label',
    ];

    public function options()
    {
        return $this->hasMany(ChoiceOption::class);
    }
}
