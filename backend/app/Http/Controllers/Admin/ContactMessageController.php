<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ContactMessageController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $messages = ContactMessage::query()
            ->when($request->query('unread'), fn ($q) => $q->where('is_read', false))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return response()->json($messages);
    }

    public function update(Request $request, ContactMessage $message): JsonResponse
    {
        $message->update($request->validate(['is_read' => ['required', 'boolean']]));

        return response()->json($message);
    }

    public function destroy(ContactMessage $message): JsonResponse
    {
        $message->delete();

        return response()->json(['message' => 'Message deleted.']);
    }
}
