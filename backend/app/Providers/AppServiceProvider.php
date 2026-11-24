<?php

namespace App\Providers;

use App\Models\EducationProgram;
use App\Models\JobListing;
use App\Models\User;
use Illuminate\Database\Eloquent\Relations\Relation;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        // Short names stored in polymorphic *_type columns.
        Relation::enforceMorphMap([
            'job' => JobListing::class,
            'program' => EducationProgram::class,
            'user' => User::class,
        ]);
    }
}
