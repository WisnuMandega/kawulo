<?php

namespace App\Http\Controllers\Owner;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Role;
use App\Models\ActivityLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class BaristaController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $baristaRole = Role::where('name', 'barista')->first();
        $query = User::where('role_id', $baristaRole->id);

        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', "%{$request->search}%")
                  ->orWhere('email', 'like', "%{$request->search}%");
            });
        }

        return response()->json($query->latest()->paginate($request->input('per_page', 10)));
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:8',
            'phone' => 'nullable|string|max:20',
        ]);

        $baristaRole = Role::where('name', 'barista')->first();
        $barista = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role_id' => $baristaRole->id,
            'phone' => $validated['phone'] ?? null,
            'is_active' => true,
        ]);

        ActivityLog::log('create', "Barista '{$barista->name}' created", $barista);

        return response()->json(['message' => 'Barista berhasil ditambahkan', 'barista' => $barista], 201);
    }

    public function update(Request $request, User $barista): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => "sometimes|email|unique:users,email,{$barista->id}",
            'password' => 'nullable|string|min:8',
            'phone' => 'nullable|string|max:20',
            'is_active' => 'boolean',
        ]);

        if (!empty($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        } else {
            unset($validated['password']);
        }

        $barista->update($validated);
        ActivityLog::log('update', "Barista '{$barista->name}' updated", $barista);

        return response()->json(['message' => 'Barista berhasil diperbarui', 'barista' => $barista]);
    }

    public function destroy(User $barista): JsonResponse
    {
        ActivityLog::log('delete', "Barista '{$barista->name}' deleted", $barista);
        $barista->delete();
        return response()->json(['message' => 'Barista berhasil dihapus']);
    }
}
