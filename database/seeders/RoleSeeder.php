<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        Role::create(['name' => 'owner', 'display_name' => 'Owner']);
        Role::create(['name' => 'barista', 'display_name' => 'Barista']);
    }
}
