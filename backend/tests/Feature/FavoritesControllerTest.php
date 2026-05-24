<?php

namespace Tests\Feature;

use App\Models\Book;
use App\Models\Category;
use App\Models\Favorite;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use PHPOpenSourceSaver\JWTAuth\Facades\JWTAuth;

class FavoritesControllerTest extends TestCase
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

    public function test_can_add_favorite(): void
    {
        $book = Book::factory()->create();

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
            ->postJson('/api/favorites/toggle', ['book_id' => $book->id]);

        $response->assertStatus(200)
            ->assertJson(['success' => true, 'is_favorite' => true]);

        $this->assertDatabaseHas('favorites', [
            'user_id' => $this->user->id,
            'book_id' => $book->id,
        ]);
    }

    public function test_can_remove_favorite(): void
    {
        $book = Book::factory()->create();
        Favorite::create(['user_id' => $this->user->id, 'book_id' => $book->id]);

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
            ->postJson('/api/favorites/toggle', ['book_id' => $book->id]);

        $response->assertStatus(200)
            ->assertJson(['success' => true, 'is_favorite' => false]);

        $this->assertDatabaseMissing('favorites', [
            'user_id' => $this->user->id,
            'book_id' => $book->id,
        ]);
    }

    public function test_can_list_favorites(): void
    {
        $book = Book::factory()->create();
        Favorite::create(['user_id' => $this->user->id, 'book_id' => $book->id]);

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
            ->getJson('/api/favorites');

        $response->assertStatus(200)
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.id', $book->id);
    }

    public function test_can_check_favorite(): void
    {
        $book = Book::factory()->create();
        Favorite::create(['user_id' => $this->user->id, 'book_id' => $book->id]);

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->token)
            ->getJson("/api/favorites/check/{$book->id}");

        $response->assertStatus(200)
            ->assertJson(['success' => true, 'is_favorite' => true]);
    }
}
