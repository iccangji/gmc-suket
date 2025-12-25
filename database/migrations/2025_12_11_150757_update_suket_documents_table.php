<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('suket_documents', function (Blueprint $table) {
            $table->dropForeign(['authority_id']);
            $table->dropColumn('authority_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('suket_documents', function (Blueprint $table) {
            $table->foreignId('authority_id')->nullable()->constrained()->nullOnDelete();
            $table->addColumn('authority_id', 'unsignedBigInteger')->nullable();
            $table->foreign('authority_id')->references('id')->on('authorities')->onDelete('cascade');
        });
    }
};
