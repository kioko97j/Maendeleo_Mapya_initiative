<?php

namespace App\Http\Controllers;

use App\Models\JobListing;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** Public job board. */
class JobListingController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $jobs = JobListing::published()
            ->search($request->query('q'), ['title', 'employer', 'city', 'summary'])
            ->when($request->query('country'), fn ($q, $v) => $q->where('country', $v))
            ->when($request->query('category'), fn ($q, $v) => $q->where('category', $v))
            ->when($request->query('job_type'), fn ($q, $v) => $q->where('job_type', $v))
            ->when($request->boolean('featured'), fn ($q) => $q->where('is_featured', true))
            ->orderByRaw("CASE WHEN status = 'open' THEN 0 ELSE 1 END")
            ->latest()
            ->paginate(min((int) $request->query('per_page', 9), 50))
            ->withQueryString();

        return response()->json($jobs);
    }

    public function show(JobListing $job): JsonResponse
    {
        abort_if($job->status === 'draft', 404);

        $user = auth('sanctum')->user();

        return response()->json([
            ...$job->toArray(),
            'has_applied' => $user ? $job->applications()->where('user_id', $user->id)->exists() : false,
        ]);
    }
}
