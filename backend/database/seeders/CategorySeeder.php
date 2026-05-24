<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            'Архитектура',
            'Искусство',
            'Биография',
            'Бизнес',
            'Детективы',
            'Компьютеры',
            'Наука',
            'Финансы',
            'Саморазвитие',
            'Философия',
            'Психология',
            'Романтика',
            'Спорт',
            'История',
            'Классика',
            'Фантастика',
            'Фэнтези',
        ];

        foreach ($categories as $name) {
            Category::firstOrCreate(
                ['name' => $name],
                ['slug' => \Illuminate\Support\Str::slug($name)]
            );
        }
    }
}
