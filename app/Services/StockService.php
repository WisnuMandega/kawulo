<?php

namespace App\Services;

use App\Models\Ingredient;
use App\Models\Menu;
use App\Models\StockHistory;
use Illuminate\Support\Facades\DB;

class StockService
{
    /**
     * Deduct stock for each ingredient used in a transaction.
     */
    public function deductStock(array $items, int $userId): void
    {
        DB::transaction(function () use ($items, $userId) {
            foreach ($items as $item) {
                $menu = Menu::with('recipes.ingredient')->find($item['menu_id']);

                if (!$menu) continue;

                foreach ($menu->recipes as $recipe) {
                    $totalNeeded = $recipe->quantity_needed * $item['quantity'];

                    $recipe->ingredient->decrement('current_stock', $totalNeeded);

                    StockHistory::create([
                        'ingredient_id' => $recipe->ingredient_id,
                        'user_id' => $userId,
                        'type' => 'out',
                        'quantity' => $totalNeeded,
                        'note' => "Auto deduct: {$item['quantity']}x {$menu->name}",
                    ]);
                }
            }
        });
    }

    /**
     * Add stock for an ingredient.
     */
    public function addStock(int $ingredientId, float $quantity, int $userId, string $note = ''): Ingredient
    {
        return DB::transaction(function () use ($ingredientId, $quantity, $userId, $note) {
            $ingredient = Ingredient::findOrFail($ingredientId);
            $ingredient->increment('current_stock', $quantity);

            StockHistory::create([
                'ingredient_id' => $ingredientId,
                'user_id' => $userId,
                'type' => 'in',
                'quantity' => $quantity,
                'note' => $note ?: 'Manual stock addition',
            ]);

            return $ingredient->fresh();
        });
    }
}
