<?php

namespace Database\Factories;

use App\Models\Purchase;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class PurchaseFactory extends Factory
{
    protected $model = Purchase::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'total_price' => fake()->randomFloat(2, 100, 5000),
            'type' => fake()->randomElement(['online', 'delivery']),
            'status' => fake()->randomElement(['online', 'shipping', 'delivered']),
            'delivery_info' => null,
        ];
    }
}
