<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('choice_groups', function (Blueprint $table) {
            $table->id();
            $table->string('key');     // e.g kondisiluka
            $table->string('label');   // Kondisi Luka
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('choice_groups');
    }
};
