<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Named job_listings so it never clashes with Laravel's queue "jobs" table.
        Schema::create('job_listings', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('employer')->nullable();
            $table->string('country')->index();
            $table->string('city')->nullable();
            $table->string('category')->index();
            $table->string('job_type', 30)->default('Full-time');
            $table->string('salary')->nullable();
            $table->unsignedInteger('vacancies')->default(1);
            $table->text('summary')->nullable();
            $table->longText('description');
            $table->longText('requirements')->nullable();
            $table->longText('benefits')->nullable();
            $table->date('deadline')->nullable();
            $table->string('status', 20)->default('open')->index(); // open | closed | draft
            $table->boolean('is_featured')->default(false);
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('job_listings');
    }
};
