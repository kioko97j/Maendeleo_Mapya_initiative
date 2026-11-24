<?php

namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\EducationProgram;
use App\Models\JobListing;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ApplicationController extends Controller
{
    /** Summary numbers for the client dashboard home. */
    public function dashboard(Request $request): JsonResponse
    {
        $user = $request->user();
        $counts = $user->applications()->selectRaw('status, count(*) as total')->groupBy('status')->pluck('total', 'status');

        return response()->json([
            'total' => $counts->sum(),
            'by_status' => $counts,
            'jobs' => $user->applications()->where('applicable_type', 'job')->count(),
            'programs' => $user->applications()->where('applicable_type', 'program')->count(),
            'recent' => $user->applications()->with('applicable')->latest()->take(5)->get(),
            'profile_complete' => $this->profileCompleteness($user),
        ]);
    }

    public function index(Request $request): JsonResponse
    {
        $applications = $request->user()->applications()
            ->with('applicable')
            ->when($request->query('type'), fn ($q, $v) => $q->where('applicable_type', $v))
            ->when($request->query('status'), fn ($q, $v) => $q->where('status', $v))
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return response()->json($applications);
    }

    public function applyForJob(Request $request, JobListing $job): JsonResponse
    {
        return $this->apply($request, $job);
    }

    public function applyForProgram(Request $request, EducationProgram $program): JsonResponse
    {
        return $this->apply($request, $program);
    }

    /** Withdraw an application that has not been decided yet. */
    public function withdraw(Request $request, Application $application): JsonResponse
    {
        abort_unless($application->user_id === $request->user()->id, 404);

        if (! in_array($application->status, ['pending', 'reviewing'], true)) {
            throw ValidationException::withMessages(['status' => 'This application can no longer be withdrawn.']);
        }

        $application->update(['status' => 'withdrawn']);

        return response()->json($application->load('applicable'));
    }

    public function downloadCv(Request $request, Application $application): StreamedResponse
    {
        abort_unless($application->user_id === $request->user()->id, 404);
        abort_unless($application->cv_path && Storage::disk('local')->exists($application->cv_path), 404, 'No CV attached.');

        return Storage::disk('local')->download($application->cv_path, $application->cv_original_name);
    }

    private function apply(Request $request, Model $opportunity): JsonResponse
    {
        $user = $request->user();

        if ($user->isAdmin()) {
            throw ValidationException::withMessages(['applicable' => 'Administrators cannot submit applications.']);
        }

        if (! $opportunity->is_accepting_applications) {
            throw ValidationException::withMessages(['applicable' => 'This opportunity is no longer accepting applications.']);
        }

        if ($opportunity->applications()->where('user_id', $user->id)->exists()) {
            throw ValidationException::withMessages(['applicable' => 'You have already applied for this opportunity.']);
        }

        $data = $request->validate([
            'cover_letter' => ['required', 'string', 'min:30', 'max:5000'],
            'cv' => ['nullable', 'file', 'mimes:pdf,doc,docx', 'max:5120'],
            'use_profile_cv' => ['nullable', 'boolean'],
        ]);

        // Each application keeps its own copy of the CV, so later profile changes don't alter it.
        $cvPath = null;
        $cvName = null;

        if ($request->hasFile('cv')) {
            $cvPath = $request->file('cv')->store('cvs/applications', 'local');
            $cvName = $request->file('cv')->getClientOriginalName();
        } elseif ($request->boolean('use_profile_cv') && $user->cv_path && Storage::disk('local')->exists($user->cv_path)) {
            $cvPath = 'cvs/applications/'.uniqid('', true).'.'.pathinfo($user->cv_path, PATHINFO_EXTENSION);
            Storage::disk('local')->copy($user->cv_path, $cvPath);
            $cvName = $user->cv_original_name;
        }

        if (! $cvPath) {
            throw ValidationException::withMessages(['cv' => 'Please attach your CV / supporting document.']);
        }

        $application = $opportunity->applications()->create([
            'user_id' => $user->id,
            'cover_letter' => $data['cover_letter'],
            'cv_path' => $cvPath,
            'cv_original_name' => $cvName,
            'status' => 'pending',
        ]);

        return response()->json($application->load('applicable'), 201);
    }

    private function profileCompleteness($user): int
    {
        $fields = ['name', 'email', 'phone', 'date_of_birth', 'gender', 'nationality', 'county',
            'passport_number', 'education_level', 'profession', 'bio', 'cv_path'];

        $filled = collect($fields)->filter(fn ($f) => filled($user->{$f}))->count();

        return (int) round($filled / count($fields) * 100);
    }
}
