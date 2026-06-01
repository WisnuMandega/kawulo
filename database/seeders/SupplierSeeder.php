<?php

namespace Database\Seeders;

use App\Models\Supplier;
use Illuminate\Database\Seeder;

class SupplierSeeder extends Seeder
{
    public function run(): void
    {
        Supplier::create([
            'name' => 'PT Kopi Nusantara',
            'phone' => '02112345678',
            'email' => 'info@kopinusantara.id',
            'address' => 'Jl. Kopi Raya No. 12, Bandung',
        ]);

        Supplier::create([
            'name' => 'CV Fresh Dairy',
            'phone' => '02198765432',
            'email' => 'order@freshdairy.co.id',
            'address' => 'Jl. Susu Segar No. 5, Bogor',
        ]);

        Supplier::create([
            'name' => 'Toko Bahan Kue Makmur',
            'phone' => '08556677889',
            'email' => 'makmur.bahan@gmail.com',
            'address' => 'Pasar Baru Blok C-15, Jakarta',
        ]);
    }
}
