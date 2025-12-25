<?php

namespace App\Services;

use App\Models\Template;
use App\Models\TemplateVariable;
use App\Models\ChoiceGroup;
use App\Models\ChoiceOption;
use Illuminate\Support\Facades\DB;

class TemplateService
{
    /**
     * Create template + variables
     */
    public function createTemplate(array $data)
    {
        return DB::transaction(function () use ($data) {
            $template = Template::create([
                'name' => $data['name'],
                'html_content' => $data['html_content'],
                'delta' => $data['delta'],
            ]);
            foreach ($data['variables'] as $var) {
                TemplateVariable::create([
                    'template_id' => $template->id,
                    'key'         => $var['key'],
                    'label'       => $var['label'],
                    'type'        => $var['type'],
                    'choice_group_id' => $var['choice_group_id'] ?? null,
                    'sort_order'  => $var['sort_order'] ?? 0
                ]);
            }

            return $template;
        });
    }

    /**
     * Update template + variables
     */
    public function updateTemplate(Template $template, array $data)
    {
        return DB::transaction(function () use ($template, $data) {

            $template->update([
                'name' => $data['name'],
                'html_content' => $data['html_content'],
                'delta' => $data['delta'],
            ]);

            // delete old variables
            $template->variables()->delete();

            // insert new ones
            foreach ($data['variables'] as $var) {
                TemplateVariable::create([
                    'template_id' => $template->id,
                    'key'         => $var['key'],
                    'label'       => $var['label'],
                    'type'        => $var['type'],
                    'choice_group_id' => $var['choice_group_id'] ?? null,
                    'sort_order'  => $var['sort_order'] ?? 0
                ]);
            }

            return $template;
        });
    }

    public function deleteTemplate(Template $template)
    {
        return $template->delete();
    }

    public function duplicateTemplate(Template $template, string $name)
    {
        return DB::transaction(function () use ($template, $name) {
            $newTemplate = $template->replicate();
            $newTemplate->name = $name;
            $newTemplate->save();
            foreach ($template['variables'] as $var) {
                TemplateVariable::create([
                    'template_id' => $newTemplate->id,
                    'key'         => $var['key'],
                    'label'       => $var['label'],
                    'type'        => $var['type'],
                    'choice_group_id' => $var['choice_group_id'] ?? null,
                    'sort_order'  => $var['sort_order'] ?? 0
                ]);
            }
            return $newTemplate;
        });
    }
}
