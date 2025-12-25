<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('choice_options', function (Blueprint $table) {
            $table->id();
            $table->foreignId('choice_group_id')->constrained('choice_groups')->onDelete('cascade');

            $table->string('value');   // e.g Parah, Perlu Perawatan
            $table->integer('sort_order')->default(0);

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('choice_options');
    }
};
