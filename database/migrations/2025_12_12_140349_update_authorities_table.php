<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('authorities', function (Blueprint $table) {
            $table->string('name')->nullable()->after('id');
            $table->string('position')->nullable()->after('name');
            $table->string('signature_image_path')->nullable()->after('position');
            $table->string('number_id')->nullable()->after('signature_image_path');
            $table->string('number_id_type')->nullable()->after('number_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('authorities', function (Blueprint $table) {
            $table->dropColumn([
                'name',
                'position',
                'signature_image_path',
                'number_id',
                'number_id_type'
            ]);
        });
    }
};
