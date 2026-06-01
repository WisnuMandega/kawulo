<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Espresso Based', 'slug' => 'espresso-based', 'icon' => 'Coffee'],
            ['name' => 'Manual Brew', 'slug' => 'manual-brew', 'icon' => 'Filter'],
            ['name' => 'Non Coffee', 'slug' => 'non-coffee', 'icon' => 'CupSoda'],
            ['name' => 'Snack & Pastry', 'slug' => 'snack-pastry', 'icon' => 'Croissant'],
            ['name' => 'Signature Drink', 'slug' => 'signature-drink', 'icon' => 'Sparkles'],
        ];

        foreach ($categories as $cat) {
            Category::create($cat);
        }
    }
}
