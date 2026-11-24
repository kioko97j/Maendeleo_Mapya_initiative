<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\EducationProgram;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class EducationProgramController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $programs = EducationProgram::withCount('applications')
            ->search($request->query('q'), ['title', 'institution', 'country', 'field_of_study'])
            ->when($request->query('status'), fn ($q, $v) => $q->where('status', $v))
            ->when($request->query('level'), fn ($q, $v) => $q->where('level', $v))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return response()->json($programs);
    }

    public function show(EducationProgram $program): JsonResponse
    {
        return response()->json($program->loadCount('applications'));
    }

    public function store(Request $request): JsonResponse
    {
        $program = new EducationProgram($this->validated($request));
        $program->created_by = $request->user()->id;
        $program->save();

        return response()->json($program, 201);
    }

    public function update(Request $request, EducationProgram $program): JsonResponse
    {
        $program->update($this->validated($request));

        return response()->json($program->fresh());
    }

    public function destroy(EducationProgram $program): JsonResponse
    {
        if ($program->applications()->exists()) {
            return response()->json([
                'message' => 'This programme has applications. Close it instead of deleting so applicant records are kept.',
            ], 422);
        }

        $program->delete();

        return response()->json(['message' => 'Programme deleted.']);
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'institution' => ['required', 'string', 'max:255'],
            'country' => ['required', 'string', 'max:100'],
            'city' => ['nullable', 'string', 'max:100'],
            'level' => ['required', Rule::in(EducationProgram::LEVELS)],
            'field_of_study' => ['nullable', 'string', 'max:255'],
            'intake' => ['nullable', 'string', 'max:100'],
            'duration' => ['nullable', 'string', 'max:100'],
            'tuition' => ['nullable', 'string', 'max:100'],
            'scholarship_available' => ['boolean'],
            'summary' => ['nullable', 'string', 'max:500'],
            'description' => ['required', 'string'],
            'requirements' => ['nullable', 'string'],
            'deadline' => ['nullable', 'date'],
            'status' => ['required', Rule::in(['open', 'closed', 'draft'])],
            'is_featured' => ['boolean'],
        ]);
    }
}
