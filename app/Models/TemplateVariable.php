<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TemplateVariable extends Model
{
    protected $fillable = [
        'template_id',
        'key',
        'label',
        'type',
        'choice_group_id',
        'sort_order',
    ];

    public function template()
    {
        return $this->belongsTo(Template::class);
    }

    public function choiceGroup()
    {
        return $this->belongsTo(ChoiceGroup::class);
    }

    public function options()
    {
        return $this->hasMany(ChoiceOption::class, 'choice_group_id', 'choice_group_id');
    }
}
