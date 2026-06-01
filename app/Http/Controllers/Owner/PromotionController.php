<?php

namespace App\Http\Controllers\Owner;

use App\Http\Controllers\Controller;
use App\Models\Promotion;
use App\Models\ActivityLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PromotionController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Promotion::query();

        if ($request->filled('search')) {
            $query->where('name', 'like', "%{$request->search}%");
        }

        if ($request->filled('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
        }

        $promotions = $query->latest()->paginate($request->input('per_page', 15));

        return response()->json($promotions);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|in:percentage,fixed',
            'value' => 'required|numeric|min:0',
            'min_order' => 'numeric|min:0',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'is_active' => 'boolean',
        ]);

        $promotion = Promotion::create($validated);
        ActivityLog::log('create', "Promotion '{$promotion->name}' created", $promotion);

        return response()->json([
            'message' => 'Promo berhasil ditambahkan',
            'promotion' => $promotion,
        ], 201);
    }

    public function update(Request $request, Promotion $promotion): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'type' => 'sometimes|in:percentage,fixed',
            'value' => 'sometimes|numeric|min:0',
            'min_order' => 'numeric|min:0',
            'start_date' => 'sometimes|date',
            'end_date' => 'sometimes|date|after_or_equal:start_date',
            'is_active' => 'boolean',
        ]);

        $promotion->update($validated);
        ActivityLog::log('update', "Promotion '{$promotion->name}' updated", $promotion);

        return response()->json([
            'message' => 'Promo berhasil diperbarui',
            'promotion' => $promotion,
        ]);
    }

    public function destroy(Promotion $promotion): JsonResponse
    {
        ActivityLog::log('delete', "Promotion '{$promotion->name}' deleted", $promotion);
        $promotion->delete();

        return response()->json([
            'message' => 'Promo berhasil dihapus',
        ]);
    }
}
