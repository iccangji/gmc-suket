<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('template_variables', function (Blueprint $table) {
            $table->id();
            $table->foreignId('template_id')->constrained()->onDelete('cascade');

            $table->string('key');        // var key
            $table->string('label');      // input label
            $table->enum('type', ['short_text', 'long_text', 'date', 'choice']);

            $table->foreignId('choice_group_id')->nullable()->constrained('choice_groups')->nullOnDelete();

            $table->integer('sort_order')->default(0);

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('template_variables');
    }
};
