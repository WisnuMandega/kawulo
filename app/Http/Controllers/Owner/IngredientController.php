<?php

namespace App\Http\Controllers\Owner;

use App\Http\Controllers\Controller;
use App\Models\Ingredient;
use App\Models\ActivityLog;
use App\Services\StockService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class IngredientController extends Controller
{
    public function __construct(
        protected StockService $stockService
    ) {}

    public function index(Request $request): JsonResponse
    {
        $query = Ingredient::with('supplier');

        if ($request->filled('search')) {
            $query->where('name', 'like', "%{$request->search}%");
        }

        if ($request->boolean('low_stock')) {
            $query->whereColumn('current_stock', '<=', 'min_stock');
        }

        $ingredients = $query->latest()->paginate($request->input('per_page', 15));

        return response()->json($ingredients);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'supplier_id' => 'nullable|exists:suppliers,id',
            'unit' => 'required|string|max:20',
            'current_stock' => 'numeric|min:0',
            'min_stock' => 'numeric|min:0',
            'price_per_unit' => 'numeric|min:0',
        ]);

        $ingredient = Ingredient::create($validated);
        ActivityLog::log('create', "Ingredient '{$ingredient->name}' created", $ingredient);

        return response()->json([
            'message' => 'Bahan baku berhasil ditambahkan',
            'ingredient' => $ingredient->load('supplier'),
        ], 201);
    }

    public function update(Request $request, Ingredient $ingredient): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'supplier_id' => 'nullable|exists:suppliers,id',
            'unit' => 'sometimes|string|max:20',
            'min_stock' => 'numeric|min:0',
            'price_per_unit' => 'numeric|min:0',
        ]);

        $ingredient->update($validated);
        ActivityLog::log('update', "Ingredient '{$ingredient->name}' updated", $ingredient);

        return response()->json([
            'message' => 'Bahan baku berhasil diperbarui',
            'ingredient' => $ingredient->fresh('supplier'),
        ]);
    }

    public function destroy(Ingredient $ingredient): JsonResponse
    {
        ActivityLog::log('delete', "Ingredient '{$ingredient->name}' deleted", $ingredient);
        $ingredient->delete();

        return response()->json([
            'message' => 'Bahan baku berhasil dihapus',
        ]);
    }

    public function addStock(Request $request, Ingredient $ingredient): JsonResponse
    {
        $request->validate([
            'quantity' => 'required|numeric|min:0.01',
            'note' => 'nullable|string|max:255',
        ]);

        $ingredient = $this->stockService->addStock(
            $ingredient->id,
            $request->quantity,
            $request->user()->id,
            $request->note ?? ''
        );

        return response()->json([
            'message' => 'Stok berhasil ditambahkan',
            'ingredient' => $ingredient->load('supplier'),
        ]);
    }

    public function stockHistory(Request $request): JsonResponse
    {
        $query = \App\Models\StockHistory::with(['ingredient', 'user']);

        if ($request->filled('ingredient_id')) {
            $query->where('ingredient_id', $request->ingredient_id);
        }

        if ($request->filled('type')) {
            $query->where('type', $request->type);
        }

        $history = $query->latest()->paginate($request->input('per_page', 20));

        return response()->json($history);
    }
}
