<?php

namespace Database\Seeders;

use App\Models\Menu;
use App\Models\Recipe;
use Illuminate\Database\Seeder;

class MenuSeeder extends Seeder
{
    public function run(): void
    {
        $menus = [
            // Espresso Based (category_id: 1)
            ['category_id' => 1, 'name' => 'Espresso', 'slug' => 'espresso', 'price' => 18000, 'description' => 'Single shot espresso klasik', 'is_featured' => true],
            ['category_id' => 1, 'name' => 'Americano', 'slug' => 'americano', 'price' => 22000, 'description' => 'Espresso dengan air panas'],
            ['category_id' => 1, 'name' => 'Cappuccino', 'slug' => 'cappuccino', 'price' => 28000, 'description' => 'Espresso, steamed milk, foam', 'is_featured' => true],
            ['category_id' => 1, 'name' => 'Cafe Latte', 'slug' => 'cafe-latte', 'price' => 28000, 'description' => 'Espresso dengan susu steamed'],
            ['category_id' => 1, 'name' => 'Vanilla Latte', 'slug' => 'vanilla-latte', 'price' => 32000, 'description' => 'Latte dengan sirup vanilla'],
            ['category_id' => 1, 'name' => 'Caramel Macchiato', 'slug' => 'caramel-macchiato', 'price' => 35000, 'description' => 'Latte dengan drizzle caramel', 'is_featured' => true],
            ['category_id' => 1, 'name' => 'Mocha', 'slug' => 'mocha', 'price' => 32000, 'description' => 'Espresso, coklat, susu'],
            // Manual Brew (category_id: 2)
            ['category_id' => 2, 'name' => 'V60 Drip', 'slug' => 'v60-drip', 'price' => 25000, 'description' => 'Pour over V60'],
            ['category_id' => 2, 'name' => 'Cold Brew', 'slug' => 'cold-brew', 'price' => 28000, 'description' => '24h cold brew', 'is_featured' => true],
            ['category_id' => 2, 'name' => 'French Press', 'slug' => 'french-press', 'price' => 25000, 'description' => 'Immersion brew full body'],
            // Non Coffee (category_id: 3)
            ['category_id' => 3, 'name' => 'Matcha Latte', 'slug' => 'matcha-latte', 'price' => 30000, 'description' => 'Matcha premium dengan susu'],
            ['category_id' => 3, 'name' => 'Coklat Panas', 'slug' => 'coklat-panas', 'price' => 25000, 'description' => 'Hot chocolate klasik'],
            ['category_id' => 3, 'name' => 'Teh Tarik', 'slug' => 'teh-tarik', 'price' => 18000, 'description' => 'Teh tarik ala Malaysia'],
            ['category_id' => 3, 'name' => 'Lemon Tea', 'slug' => 'lemon-tea', 'price' => 18000, 'description' => 'Teh lemon segar'],
            // Snack (category_id: 4)
            ['category_id' => 4, 'name' => 'Croissant', 'slug' => 'croissant', 'price' => 22000, 'description' => 'Butter croissant renyah'],
            ['category_id' => 4, 'name' => 'Banana Bread', 'slug' => 'banana-bread', 'price' => 18000, 'description' => 'Banana bread homemade'],
            // Signature (category_id: 5)
            ['category_id' => 5, 'name' => 'Kawulo Aren Latte', 'slug' => 'Kawulo-aren-latte', 'price' => 30000, 'description' => 'Signature! Espresso + gula aren + susu', 'is_featured' => true],
            ['category_id' => 5, 'name' => 'Kawulo Sunset', 'slug' => 'Kawulo-sunset', 'price' => 35000, 'description' => 'Espresso + vanilla + caramel + susu', 'is_featured' => true],
        ];

        foreach ($menus as $m) {
            Menu::create($m);
        }

        // Recipes (ingredient mappings)
        $recipes = [
            // Espresso: 18g arabica
            ['menu_id' => 1, 'ingredient_id' => 1, 'quantity_needed' => 18],
            // Americano: 18g arabica
            ['menu_id' => 2, 'ingredient_id' => 1, 'quantity_needed' => 18],
            // Cappuccino: 18g arabica + 150ml susu
            ['menu_id' => 3, 'ingredient_id' => 1, 'quantity_needed' => 18],
            ['menu_id' => 3, 'ingredient_id' => 3, 'quantity_needed' => 150],
            // Cafe Latte: 18g arabica + 200ml susu
            ['menu_id' => 4, 'ingredient_id' => 1, 'quantity_needed' => 18],
            ['menu_id' => 4, 'ingredient_id' => 3, 'quantity_needed' => 200],
            // Vanilla Latte: 18g arabica + 200ml susu + 20ml vanilla
            ['menu_id' => 5, 'ingredient_id' => 1, 'quantity_needed' => 18],
            ['menu_id' => 5, 'ingredient_id' => 3, 'quantity_needed' => 200],
            ['menu_id' => 5, 'ingredient_id' => 8, 'quantity_needed' => 20],
            // Caramel Macchiato
            ['menu_id' => 6, 'ingredient_id' => 1, 'quantity_needed' => 18],
            ['menu_id' => 6, 'ingredient_id' => 3, 'quantity_needed' => 200],
            ['menu_id' => 6, 'ingredient_id' => 9, 'quantity_needed' => 20],
            // Mocha
            ['menu_id' => 7, 'ingredient_id' => 1, 'quantity_needed' => 18],
            ['menu_id' => 7, 'ingredient_id' => 3, 'quantity_needed' => 150],
            ['menu_id' => 7, 'ingredient_id' => 6, 'quantity_needed' => 20],
            // V60
            ['menu_id' => 8, 'ingredient_id' => 1, 'quantity_needed' => 15],
            // Cold Brew
            ['menu_id' => 9, 'ingredient_id' => 1, 'quantity_needed' => 30],
            // Matcha Latte
            ['menu_id' => 11, 'ingredient_id' => 7, 'quantity_needed' => 10],
            ['menu_id' => 11, 'ingredient_id' => 3, 'quantity_needed' => 200],
            // Kawulo Aren Latte
            ['menu_id' => 17, 'ingredient_id' => 1, 'quantity_needed' => 18],
            ['menu_id' => 17, 'ingredient_id' => 3, 'quantity_needed' => 200],
            ['menu_id' => 17, 'ingredient_id' => 5, 'quantity_needed' => 25],
        ];

        foreach ($recipes as $r) {
            Recipe::create($r);
        }
    }
}
