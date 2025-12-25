<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\SuketDocument>
 */
class SuketDocumentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'template_id' => 11,
            'user_id' => 1,
            'data' => '{}',
            'unique_number' => fake()->unique()->numerify('SUKET-#####'),
        ];
    }
}
