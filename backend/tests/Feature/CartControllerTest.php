<?php

namespace Tests\Feature;

use App\Models\Book;
use App\Models\CartItem;
use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use PHPOpenSourceSaver\JWTAuth\Facades\JWTAuth;

class CartControllerTest extends TestCase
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

    public function test_can_add_item_to_cart(): void
    {
        $book = Book::factory()->create();

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
            ->postJson('/api/cart/add', [
                'book_id' => $book->id,
                'type' => 'online',
                'quantity' => 1,
            ]);

        $response->assertStatus(200)
            ->assertJson(['success' => true]);

        $this->assertDatabaseHas('cart_items', [
            'user_id' => $this->user->id,
            'book_id' => $book->id,
            'type' => 'online',
        ]);
    }

    public function test_can_list_cart_items(): void
    {
        $book = Book::factory()->create();
        CartItem::create([
            'user_id' => $this->user->id,
            'book_id' => $book->id,
            'type' => 'online',
            'quantity' => 2,
        ]);

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
            ->getJson('/api/cart');

        $response->assertStatus(200)
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.quantity', 2);
    }

    public function test_can_remove_cart_item(): void
    {
        $book = Book::factory()->create();
        $item = CartItem::create([
            'user_id' => $this->user->id,
            'book_id' => $book->id,
            'type' => 'online',
            'quantity' => 1,
        ]);

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
            ->deleteJson("/api/cart/{$item->id}");

        $response->assertStatus(200)
            ->assertJson(['success' => true]);

        $this->assertDatabaseMissing('cart_items', ['id' => $item->id]);
    }

    public function test_can_update_cart_quantity(): void
    {
        $book = Book::factory()->create();
        $item = CartItem::create([
            'user_id' => $this->user->id,
            'book_id' => $book->id,
            'type' => 'hardcover',
            'quantity' => 1,
        ]);

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
            ->putJson("/api/cart/{$item->id}", ['quantity' => 3]);

        $response->assertStatus(200)
            ->assertJson(['success' => true]);

        $this->assertDatabaseHas('cart_items', [
            'id' => $item->id,
            'quantity' => 3,
        ]);
    }
}
