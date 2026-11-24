<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('education_programs', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('institution');
            $table->string('country')->index();
            $table->string('city')->nullable();
            $table->string('level', 40)->index(); // Certificate, Diploma, Bachelor's, Master's, PhD, Short Course
            $table->string('field_of_study')->nullable();
            $table->string('intake')->nullable();
            $table->string('duration')->nullable();
            $table->string('tuition')->nullable();
            $table->boolean('scholarship_available')->default(false);
            $table->text('summary')->nullable();
            $table->longText('description');
            $table->longText('requirements')->nullable();
            $table->date('deadline')->nullable();
            $table->string('status', 20)->default('open')->index(); // open | closed | draft
            $table->boolean('is_featured')->default(false);
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('education_programs');
    }
};
