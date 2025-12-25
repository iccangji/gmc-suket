<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('suket_documents', function (Blueprint $table) {
            $table->id();

            $table->foreignId('template_id')->constrained()->onDelete('restrict');
            $table->foreignId('authority_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');

            $table->json('data');                    // dynamic variable values
            $table->string('unique_number')->unique();
            $table->string('qr_code_path')->nullable();
            $table->string('pdf_path')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('suket_documents');
    }
};
