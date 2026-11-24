<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Symfony\Component\HttpFoundation\StreamedResponse;

class UserController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $users = User::withCount('applications')
            ->when($request->query('role'), fn ($q, $v) => $q->where('role', $v))
            ->when($request->query('q'), fn ($q, $term) => $q->where(fn ($q) => $q
                ->where('name', 'like', "%{$term}%")
                ->orWhere('email', 'like', "%{$term}%")
                ->orWhere('phone', 'like', "%{$term}%")))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return response()->json($users);
    }

    public function show(User $user): JsonResponse
    {
        return response()->json([
            ...$user->toArray(),
            'applications' => $user->applications()->with('applicable')->latest()->get(),
        ]);
    }

    /** Create another administrator account. */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'phone' => ['nullable', 'string', 'max:30'],
            'password' => ['required', Password::min(8)->letters()->numbers()],
        ]);

        $user = User::create($data);
        $user->forceFill(['role' => User::ROLE_ADMIN])->save();

        return response()->json($user, 201);
    }

    /** Activate/deactivate an account or change its role. */
    public function update(Request $request, User $user): JsonResponse
    {
        $data = $request->validate([
            'is_active' => ['sometimes', 'boolean'],
            'role' => ['sometimes', Rule::in([User::ROLE_ADMIN, User::ROLE_CLIENT])],
        ]);

        if ($user->is($request->user())) {
            return response()->json(['message' => 'You cannot change your own role or status.'], 422);
        }

        $user->forceFill($data)->save();

        if (array_key_exists('is_active', $data) && ! $data['is_active']) {
            $user->tokens()->delete(); // sign the user out everywhere
        }

        return response()->json($user->fresh());
    }

    public function destroy(Request $request, User $user): JsonResponse
    {
        if ($user->is($request->user())) {
            return response()->json(['message' => 'You cannot delete your own account.'], 422);
        }

        $paths = $user->applications()->whereNotNull('cv_path')->pluck('cv_path')->push($user->cv_path)->filter();
        Storage::disk('local')->delete($paths->all());

        $user->tokens()->delete();
        $user->delete();

        return response()->json(['message' => 'User deleted.']);
    }

    public function downloadCv(User $user): StreamedResponse
    {
        abort_unless($user->cv_path && Storage::disk('local')->exists($user->cv_path), 404, 'No CV uploaded.');

        return Storage::disk('local')->download($user->cv_path, $user->cv_original_name);
    }
}
