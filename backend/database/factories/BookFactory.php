<?php

namespace Database\Factories;

use App\Models\Book;
use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;

class BookFactory extends Factory
{
    protected $model = Book::class;

    public function definition(): array
    {
        return [
            'title' => fake()->sentence(3),
            'author' => fake()->name(),
            'category_id' => Category::factory(),
            'online_price' => fake()->randomFloat(2, 100, 1000),
            'hardcover_price' => fake()->randomFloat(2, 200, 2000),
            'rating' => fake()->randomFloat(1, 1, 5),
            'description' => fake()->paragraph(),
            'pages' => fake()->numberBetween(100, 1000),
            'year' => fake()->numberBetween(1900, 2025),
            'is_recommended' => fake()->boolean(),
            'is_new' => fake()->boolean(),
        ];
    }
}
