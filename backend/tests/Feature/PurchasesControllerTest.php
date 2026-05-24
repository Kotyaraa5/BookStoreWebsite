<?php

namespace Tests\Feature;

use App\Models\Book;
use App\Models\CartItem;
use App\Models\Category;
use App\Models\Purchase;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use PHPOpenSourceSaver\JWTAuth\Facades\JWTAuth;

class PurchasesControllerTest extends TestCase
{
    use RefreshDatabase;

    protected $user;
    protected $token;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(\Database\Seeders\CategorySeeder::class);
        $this->user = User::factory()->create();
        $this->token = JWTAuth::fromUser($this->user);
    }

    public function test_can_create_purchase(): void
    {
        $book = Book::factory()->create(['online_price' => 450]);

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
            ->postJson('/api/purchases', [
                'type' => 'online',
                'items' => [
                    [
                        'book_id' => $book->id,
                        'type' => 'online',
                        'quantity' => 1,
                        'price' => 450,
                    ]
                ],
                'total_price' => 450,
            ]);

        $response->assertStatus(200)
            ->assertJson(['success' => true])
            ->assertJsonPath('data.total_price', 450);

        $this->assertDatabaseHas('purchases', [
            'user_id' => $this->user->id,
            'total_price' => 450,
            'type' => 'online',
        ]);
    }

    public function test_can_list_purchases(): void
    {
        $book = Book::factory()->create();
        $purchase = Purchase::create([
            'user_id' => $this->user->id,
            'total_price' => 450,
            'type' => 'online',
            'status' => 'online',
        ]);

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
            ->getJson('/api/purchases');

        $response->assertStatus(200)
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.id', $purchase->id);
    }

    public function test_can_update_purchase_status(): void
    {
        $purchase = Purchase::create([
            'user_id' => $this->user->id,
            'total_price' => 640,
            'type' => 'delivery',
            'status' => 'shipping',
        ]);

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
            ->putJson("/api/purchases/{$purchase->id}/status", ['status' => 'delivered']);

        $response->assertStatus(200)
            ->assertJson(['success' => true]);

        $this->assertDatabaseHas('purchases', [
            'id' => $purchase->id,
            'status' => 'delivered',
        ]);
    }
}
