<?php

namespace App\Http\Controllers\Barista;

use App\Http\Controllers\Controller;
use App\Models\Ingredient;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InventoryController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Ingredient::with('supplier');

        if ($request->filled('search')) {
            $query->where('name', 'like', "%{$request->search}%");
        }

        return response()->json($query->orderBy('name')->paginate($request->input('per_page', 20)));
    }

    public function lowStock(): JsonResponse
    {
        $lowStock = Ingredient::with('supplier')
            ->whereColumn('current_stock', '<=', 'min_stock')
            ->get();

        return response()->json($lowStock);
    }
}
