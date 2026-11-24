<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\JobListing;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class JobListingController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $jobs = JobListing::withCount('applications')
            ->search($request->query('q'), ['title', 'employer', 'country', 'city'])
            ->when($request->query('status'), fn ($q, $v) => $q->where('status', $v))
            ->when($request->query('category'), fn ($q, $v) => $q->where('category', $v))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return response()->json($jobs);
    }

    public function show(JobListing $job): JsonResponse
    {
        return response()->json($job->loadCount('applications'));
    }

    public function store(Request $request): JsonResponse
    {
        $job = new JobListing($this->validated($request));
        $job->created_by = $request->user()->id;
        $job->save();

        return response()->json($job, 201);
    }

    public function update(Request $request, JobListing $job): JsonResponse
    {
        $job->update($this->validated($request));

        return response()->json($job->fresh());
    }

    public function destroy(JobListing $job): JsonResponse
    {
        if ($job->applications()->exists()) {
            return response()->json([
                'message' => 'This job has applications. Close it instead of deleting so applicant records are kept.',
            ], 422);
        }

        $job->delete();

        return response()->json(['message' => 'Job deleted.']);
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'employer' => ['nullable', 'string', 'max:255'],
            'country' => ['required', 'string', 'max:100'],
            'city' => ['nullable', 'string', 'max:100'],
            'category' => ['required', 'string', 'max:100'],
            'job_type' => ['required', Rule::in(JobListing::TYPES)],
            'salary' => ['nullable', 'string', 'max:100'],
            'vacancies' => ['required', 'integer', 'min:1', 'max:10000'],
            'summary' => ['nullable', 'string', 'max:500'],
            'description' => ['required', 'string'],
            'requirements' => ['nullable', 'string'],
            'benefits' => ['nullable', 'string'],
            'deadline' => ['nullable', 'date'],
            'status' => ['required', Rule::in(['open', 'closed', 'draft'])],
            'is_featured' => ['boolean'],
        ]);
    }
}
