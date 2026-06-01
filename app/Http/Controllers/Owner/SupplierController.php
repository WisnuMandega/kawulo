<?php

namespace App\Http\Controllers\Owner;

use App\Http\Controllers\Controller;
use App\Models\Supplier;
use App\Models\ActivityLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SupplierController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Supplier::withCount('ingredients');

        if ($request->filled('search')) {
            $query->where('name', 'like', "%{$request->search}%");
        }

        $suppliers = $query->latest()->paginate($request->input('per_page', 15));

        return response()->json($suppliers);
    }

    public function all(): JsonResponse
    {
        return response()->json(Supplier::all());
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'address' => 'nullable|string',
        ]);

        $supplier = Supplier::create($validated);
        ActivityLog::log('create', "Supplier '{$supplier->name}' created", $supplier);

        return response()->json([
            'message' => 'Supplier berhasil ditambahkan',
            'supplier' => $supplier,
        ], 201);
    }

    public function update(Request $request, Supplier $supplier): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'address' => 'nullable|string',
        ]);

        $supplier->update($validated);
        ActivityLog::log('update', "Supplier '{$supplier->name}' updated", $supplier);

        return response()->json([
            'message' => 'Supplier berhasil diperbarui',
            'supplier' => $supplier,
        ]);
    }

    public function destroy(Supplier $supplier): JsonResponse
    {
        ActivityLog::log('delete', "Supplier '{$supplier->name}' deleted", $supplier);
        $supplier->delete();

        return response()->json([
            'message' => 'Supplier berhasil dihapus',
        ]);
    }
}
