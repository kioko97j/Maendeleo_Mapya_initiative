<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Application;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ApplicationController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $applications = Application::with(['user:id,name,email,phone', 'applicable'])
            ->when($request->query('type'), fn ($q, $v) => $q->where('applicable_type', $v))
            ->when($request->query('status'), fn ($q, $v) => $q->where('status', $v))
            ->when($request->query('applicable_id'), fn ($q, $v) => $q->where('applicable_id', $v))
            ->when($request->query('user_id'), fn ($q, $v) => $q->where('user_id', $v))
            ->when($request->query('q'), function ($q, $term) {
                $q->where(fn ($q) => $q->where('reference', 'like', "%{$term}%")
                    ->orWhereHas('user', fn ($u) => $u->where('name', 'like', "%{$term}%")->orWhere('email', 'like', "%{$term}%")));
            })
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return response()->json($applications);
    }

    public function show(Application $application): JsonResponse
    {
        return response()->json($application->load(['user', 'applicable']));
    }

    public function update(Request $request, Application $application): JsonResponse
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(Application::STATUSES)],
            'admin_notes' => ['nullable', 'string', 'max:5000'],
        ]);

        $application->update([...$data, 'reviewed_at' => now()]);

        return response()->json($application->load(['user', 'applicable']));
    }

    public function destroy(Application $application): JsonResponse
    {
        if ($application->cv_path) {
            Storage::disk('local')->delete($application->cv_path);
        }

        $application->delete();

        return response()->json(['message' => 'Application deleted.']);
    }

    public function downloadCv(Application $application): StreamedResponse
    {
        abort_unless($application->cv_path && Storage::disk('local')->exists($application->cv_path), 404, 'No CV attached.');

        return Storage::disk('local')->download($application->cv_path, $application->cv_original_name);
    }
}
