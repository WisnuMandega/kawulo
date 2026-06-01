<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $ownerRole = Role::where('name', 'owner')->first();
        $baristaRole = Role::where('name', 'barista')->first();

        User::create([
            'name' => 'Pak Joko (Owner)',
            'email' => 'owner@Kawulo.com',
            'password' => Hash::make('password'),
            'role_id' => $ownerRole->id,
            'phone' => '081234567890',
            'is_active' => true,
        ]);

        User::create([
            'name' => 'Rina Barista',
            'email' => 'rina@Kawulo.com',
            'password' => Hash::make('password'),
            'role_id' => $baristaRole->id,
            'phone' => '081298765432',
            'is_active' => true,
        ]);

        User::create([
            'name' => 'Budi Barista',
            'email' => 'budi@Kawulo.com',
            'password' => Hash::make('password'),
            'role_id' => $baristaRole->id,
            'phone' => '081311223344',
            'is_active' => true,
        ]);
    }
}
