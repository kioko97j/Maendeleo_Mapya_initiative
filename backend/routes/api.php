<?php

use App\Http\Controllers\Admin;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\Client;
use App\Http\Controllers\EducationProgramController;
use App\Http\Controllers\JobListingController;
use App\Http\Controllers\PublicController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public
|--------------------------------------------------------------------------
*/
Route::get('/stats', [PublicController::class, 'stats']);
Route::get('/options', [PublicController::class, 'options']);
Route::post('/contact', [PublicController::class, 'contact'])->middleware('throttle:5,1');

Route::get('/jobs', [JobListingController::class, 'index']);
Route::get('/jobs/{job:slug}', [JobListingController::class, 'show']);
Route::get('/programs', [EducationProgramController::class, 'index']);
Route::get('/programs/{program:slug}', [EducationProgramController::class, 'show']);

Route::middleware('throttle:10,1')->group(function () {
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::post('/auth/login', [AuthController::class, 'login']);
});

/*
|--------------------------------------------------------------------------
| Signed in (clients and admins)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    Route::put('/profile', [Client\ProfileController::class, 'update']);
    Route::put('/profile/password', [Client\ProfileController::class, 'updatePassword']);
    Route::post('/profile/cv', [Client\ProfileController::class, 'uploadCv']);
    Route::get('/profile/cv', [Client\ProfileController::class, 'downloadCv']);

    // Client dashboard
    Route::prefix('my')->group(function () {
        Route::get('/dashboard', [Client\ApplicationController::class, 'dashboard']);
        Route::get('/applications', [Client\ApplicationController::class, 'index']);
        Route::post('/applications/{application}/withdraw', [Client\ApplicationController::class, 'withdraw']);
        Route::get('/applications/{application}/cv', [Client\ApplicationController::class, 'downloadCv']);
    });

    Route::post('/jobs/{job}/apply', [Client\ApplicationController::class, 'applyForJob']);
    Route::post('/programs/{program}/apply', [Client\ApplicationController::class, 'applyForProgram']);

    /*
    |----------------------------------------------------------------------
    | Admin
    |----------------------------------------------------------------------
    */
    Route::prefix('admin')->middleware('admin')->group(function () {
        Route::get('/dashboard', Admin\DashboardController::class);

        Route::apiResource('jobs', Admin\JobListingController::class);
        Route::apiResource('programs', Admin\EducationProgramController::class);

        Route::get('/applications/{application}/cv', [Admin\ApplicationController::class, 'downloadCv']);
        Route::apiResource('applications', Admin\ApplicationController::class)->except('store');

        Route::get('/users/{user}/cv', [Admin\UserController::class, 'downloadCv']);
        Route::apiResource('users', Admin\UserController::class);

        Route::apiResource('messages', Admin\ContactMessageController::class)->only(['index', 'update', 'destroy']);
    });
});
