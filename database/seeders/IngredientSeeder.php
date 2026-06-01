<?php

namespace Database\Seeders;

use App\Models\Ingredient;
use Illuminate\Database\Seeder;

class IngredientSeeder extends Seeder
{
    public function run(): void
    {
        $ingredients = [
            ['name' => 'Biji Kopi Arabica', 'unit' => 'gram', 'current_stock' => 5000, 'min_stock' => 1000, 'price_per_unit' => 1.5, 'supplier_id' => 1],
            ['name' => 'Biji Kopi Robusta', 'unit' => 'gram', 'current_stock' => 3000, 'min_stock' => 800, 'price_per_unit' => 1.0, 'supplier_id' => 1],
            ['name' => 'Susu Full Cream', 'unit' => 'ml', 'current_stock' => 10000, 'min_stock' => 2000, 'price_per_unit' => 0.03, 'supplier_id' => 2],
            ['name' => 'Susu Oat', 'unit' => 'ml', 'current_stock' => 5000, 'min_stock' => 1000, 'price_per_unit' => 0.05, 'supplier_id' => 2],
            ['name' => 'Gula Aren', 'unit' => 'gram', 'current_stock' => 3000, 'min_stock' => 500, 'price_per_unit' => 0.08, 'supplier_id' => 3],
            ['name' => 'Coklat Bubuk', 'unit' => 'gram', 'current_stock' => 2000, 'min_stock' => 400, 'price_per_unit' => 0.12, 'supplier_id' => 3],
            ['name' => 'Matcha Powder', 'unit' => 'gram', 'current_stock' => 500, 'min_stock' => 200, 'price_per_unit' => 0.50, 'supplier_id' => 3],
            ['name' => 'Sirup Vanilla', 'unit' => 'ml', 'current_stock' => 2000, 'min_stock' => 400, 'price_per_unit' => 0.04, 'supplier_id' => 3],
            ['name' => 'Sirup Caramel', 'unit' => 'ml', 'current_stock' => 2000, 'min_stock' => 400, 'price_per_unit' => 0.04, 'supplier_id' => 3],
            ['name' => 'Whipped Cream', 'unit' => 'gram', 'current_stock' => 1500, 'min_stock' => 300, 'price_per_unit' => 0.10, 'supplier_id' => 2],
            ['name' => 'Es Batu', 'unit' => 'pcs', 'current_stock' => 500, 'min_stock' => 100, 'price_per_unit' => 0.50, 'supplier_id' => null],
            ['name' => 'Cup Plastik 16oz', 'unit' => 'pcs', 'current_stock' => 200, 'min_stock' => 50, 'price_per_unit' => 1.50, 'supplier_id' => 3],
        ];

        foreach ($ingredients as $ing) {
            Ingredient::create($ing);
        }
    }
}
