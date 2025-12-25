<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;

use App\Models\FooterSetting;
use App\Models\Token;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {

        User::create([
            'name' => 'Admin',
            'username' => 'adminsuket',
            'password' => Hash::make(env('ADMIN_PASSWORD', 'password')),
            'role' => 'admin',
            'phone' => '081234567890',
        ]);

        // User::factory(1)->create();

        // create default token
        $adminId = User::where('username', 'adminsuket')->value('id');
        Token::create([
            'user_id' => $adminId,
            'token'   => '12345',
            'status'  => 'unused',
        ]);

        // create default footer
        FooterSetting::create([
            'html_content' => '',
            'delta'        => '',
        ]);
    }
}
