<?php

namespace Database\Factories;

use App\Models\CartItem;
use App\Models\Book;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class CartItemFactory extends Factory
{
    protected $model = CartItem::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'book_id' => Book::factory(),
            'type' => fake()->randomElement(['online', 'hardcover']),
            'quantity' => fake()->numberBetween(1, 5),
        ];
    }
}
