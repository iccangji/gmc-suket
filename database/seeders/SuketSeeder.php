<?php

namespace Database\Seeders;

use App\Models\SuketDocument;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SuketSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        SuketDocument::factory()->count(100)->create();
    }
}
