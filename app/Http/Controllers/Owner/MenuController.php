<?php

namespace App\Http\Controllers\Owner;

use App\Http\Controllers\Controller;
use App\Models\Menu;
use App\Models\ActivityLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class MenuController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Menu::with('category');

        if ($request->filled('search')) {
            $query->where('name', 'like', "%{$request->search}%");
        }

        if ($request->filled('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        if ($request->filled('is_available')) {
            $query->where('is_available', $request->boolean('is_available'));
        }

        $menus = $query->latest()->paginate($request->input('per_page', 10));

        return response()->json($menus);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'image' => 'nullable|image|max:2048',
            'is_available' => 'boolean',
            'is_featured' => 'boolean',
            'recipes' => 'nullable|array',
            'recipes.*.ingredient_id' => 'required_with:recipes|exists:ingredients,id',
            'recipes.*.quantity_needed' => 'required_with:recipes|numeric|min:0.01',
        ]);

        $validated['slug'] = Str::slug($validated['name']) . '-' . Str::random(5);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('menus', 'public');
        }

        $menu = Menu::create($validated);

        if (!empty($validated['recipes'])) {
            foreach ($validated['recipes'] as $recipe) {
                $menu->recipes()->create($recipe);
            }
        }

        ActivityLog::log('create', "Menu '{$menu->name}' created", $menu);

        return response()->json([
            'message' => 'Menu berhasil ditambahkan',
            'menu' => $menu->load('category', 'ingredients'),
        ], 201);
    }

    public function show(Menu $menu): JsonResponse
    {
        return response()->json([
            'menu' => $menu->load('category', 'ingredients'),
        ]);
    }

    public function update(Request $request, Menu $menu): JsonResponse
    {
        $validated = $request->validate([
            'category_id' => 'sometimes|exists:categories,id',
            'name' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'price' => 'sometimes|numeric|min:0',
            'image' => 'nullable|image|max:2048',
            'is_available' => 'boolean',
            'is_featured' => 'boolean',
            'recipes' => 'nullable|array',
            'recipes.*.ingredient_id' => 'required_with:recipes|exists:ingredients,id',
            'recipes.*.quantity_needed' => 'required_with:recipes|numeric|min:0.01',
        ]);

        if ($request->has('name') && $request->name !== $menu->name) {
            $validated['slug'] = Str::slug($validated['name']) . '-' . Str::random(5);
        }

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('menus', 'public');
        }

        $menu->update($validated);

        if (isset($validated['recipes'])) {
            $menu->recipes()->delete();
            foreach ($validated['recipes'] as $recipe) {
                $menu->recipes()->create($recipe);
            }
        }

        ActivityLog::log('update', "Menu '{$menu->name}' updated", $menu);

        return response()->json([
            'message' => 'Menu berhasil diperbarui',
            'menu' => $menu->fresh(['category', 'ingredients']),
        ]);
    }

    public function destroy(Menu $menu): JsonResponse
    {
        ActivityLog::log('delete', "Menu '{$menu->name}' deleted", $menu);
        $menu->delete();

        return response()->json([
            'message' => 'Menu berhasil dihapus',
        ]);
    }
}
