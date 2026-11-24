<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\ContactMessage;
use App\Models\EducationProgram;
use App\Models\JobListing;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicController extends Controller
{
    /** Headline numbers for the home page. */
    public function stats(): JsonResponse
    {
        return response()->json([
            'open_jobs' => JobListing::acceptingApplications()->count(),
            'open_programs' => EducationProgram::acceptingApplications()->count(),
            'countries' => JobListing::published()->distinct()->pluck('country')
                ->merge(EducationProgram::published()->distinct()->pluck('country'))
                ->unique()->count(),
            'clients' => User::where('role', User::ROLE_CLIENT)->count(),
            'placements' => Application::where('status', 'accepted')->count(),
        ]);
    }

    /** Values used to build filter dropdowns and admin forms. */
    public function options(): JsonResponse
    {
        return response()->json([
            'job_categories' => JobListing::CATEGORIES,
            'job_types' => JobListing::TYPES,
            'education_levels' => EducationProgram::LEVELS,
            'application_statuses' => Application::STATUSES,
            'job_countries' => JobListing::published()->distinct()->orderBy('country')->pluck('country'),
            'program_countries' => EducationProgram::published()->distinct()->orderBy('country')->pluck('country'),
        ]);
    }

    public function contact(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:30'],
            'subject' => ['required', 'string', 'max:255'],
            'message' => ['required', 'string', 'max:5000'],
        ]);

        ContactMessage::create($data);

        return response()->json(['message' => 'Thank you! We have received your message and will get back to you shortly.'], 201);
    }
}
