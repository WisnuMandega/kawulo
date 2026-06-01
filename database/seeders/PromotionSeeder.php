<?php

namespace Database\Seeders;

use App\Models\Promotion;
use Illuminate\Database\Seeder;

class PromotionSeeder extends Seeder
{
    public function run(): void
    {
        Promotion::create([
            'name' => 'Grand Opening 20%',
            'type' => 'percentage',
            'value' => 20,
            'min_order' => 50000,
            'start_date' => now()->startOfMonth(),
            'end_date' => now()->endOfMonth(),
            'is_active' => true,
        ]);

        Promotion::create([
            'name' => 'Diskon Rp 10.000',
            'type' => 'fixed',
            'value' => 10000,
            'min_order' => 30000,
            'start_date' => now()->startOfMonth(),
            'end_date' => now()->addMonths(2)->endOfMonth(),
            'is_active' => true,
        ]);
    }
}
