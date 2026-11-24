<?php

namespace App\Http\Controllers;

use App\Models\EducationProgram;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** Public further-education / study-abroad listings. */
class EducationProgramController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $programs = EducationProgram::published()
            ->search($request->query('q'), ['title', 'institution', 'field_of_study', 'city', 'summary'])
            ->when($request->query('country'), fn ($q, $v) => $q->where('country', $v))
            ->when($request->query('level'), fn ($q, $v) => $q->where('level', $v))
            ->when($request->boolean('scholarship'), fn ($q) => $q->where('scholarship_available', true))
            ->when($request->boolean('featured'), fn ($q) => $q->where('is_featured', true))
            ->orderByRaw("CASE WHEN status = 'open' THEN 0 ELSE 1 END")
            ->latest()
            ->paginate(min((int) $request->query('per_page', 9), 50))
            ->withQueryString();

        return response()->json($programs);
    }

    public function show(EducationProgram $program): JsonResponse
    {
        abort_if($program->status === 'draft', 404);

        $user = auth('sanctum')->user();

        return response()->json([
            ...$program->toArray(),
            'has_applied' => $user ? $program->applications()->where('user_id', $user->id)->exists() : false,
        ]);
    }
}
