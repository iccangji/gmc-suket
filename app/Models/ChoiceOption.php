<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChoiceOption extends Model
{
    protected $fillable = [
        'choice_group_id',
        'value',
        'sort_order',
    ];

    public function group()
    {
        return $this->belongsTo(ChoiceGroup::class, 'choice_group_id');
    }
}
