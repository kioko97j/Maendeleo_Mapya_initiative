<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\ContactMessage;
use App\Models\EducationProgram;
use App\Models\JobListing;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function __invoke(): JsonResponse
    {
        $statusCounts = Application::selectRaw('status, count(*) as total')->groupBy('status')->pluck('total', 'status');

        // Applications per month for the last 6 months.
        $months = collect(range(5, 0))->map(function ($i) {
            $start = now()->startOfMonth()->subMonths($i);

            return [
                'month' => $start->format('M Y'),
                'jobs' => Application::where('applicable_type', 'job')
                    ->whereBetween('created_at', [$start, $start->copy()->endOfMonth()])->count(),
                'programs' => Application::where('applicable_type', 'program')
                    ->whereBetween('created_at', [$start, $start->copy()->endOfMonth()])->count(),
            ];
        });

        return response()->json([
            'totals' => [
                'clients' => User::where('role', User::ROLE_CLIENT)->count(),
                'jobs' => JobListing::count(),
                'open_jobs' => JobListing::acceptingApplications()->count(),
                'programs' => EducationProgram::count(),
                'open_programs' => EducationProgram::acceptingApplications()->count(),
                'applications' => $statusCounts->sum(),
                'pending_applications' => (int) ($statusCounts['pending'] ?? 0),
                'unread_messages' => ContactMessage::where('is_read', false)->count(),
            ],
            'applications_by_status' => $statusCounts,
            'applications_by_month' => $months,
            'recent_applications' => Application::with(['user:id,name,email', 'applicable'])->latest()->take(8)->get(),
            'recent_clients' => User::where('role', User::ROLE_CLIENT)->latest()->take(5)->get(['id', 'name', 'email', 'created_at']),
        ]);
    }
}
