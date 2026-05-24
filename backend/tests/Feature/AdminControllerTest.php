<?php

namespace Tests\Feature;

use App\Models\Book;
use App\Models\Category;
use App\Models\Purchase;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use PHPOpenSourceSaver\JWTAuth\Facades\JWTAuth;

class AdminControllerTest extends TestCase
{
    use RefreshDatabase;

    protected $admin;
    protected $adminToken;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(\Database\Seeders\CategorySeeder::class);
        $this->admin = User::factory()->admin()->create();
        $this->adminToken = JWTAuth::fromUser($this->admin);
    }

    public function test_admin_can_access_dashboard(): void
    {
        Book::factory()->count(3)->create();
        Purchase::factory()->count(2)->create(['user_id' => $this->admin->id]);

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->adminToken)
            ->getJson('/api/admin/dashboard');

        $response->assertStatus(200)
            ->assertJson(['success' => true])
            ->assertJsonPath('data.total_books', 3)
            ->assertJsonPath('data.total_users', 1);
    }

    public function test_non_admin_cannot_access_dashboard(): void
    {
        $user = User::factory()->create();
        $token = JWTAuth::fromUser($user);

        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->getJson('/api/admin/dashboard');

        $response->assertStatus(403);
    }

    public function test_admin_can_view_logs(): void
    {
        $response = $this->withHeader('Authorization', 'Bearer ' . $this->adminToken)
            ->getJson('/api/admin/logs');

        $response->assertStatus(200)
            ->assertJson(['success' => true]);
    }

    public function test_admin_can_create_book(): void
    {
        $category = Category::first();

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->adminToken)
            ->postJson('/api/admin/books', [
                'title' => 'Test Book',
                'author' => 'Test Author',
                'category_id' => $category->id,
                'online_price' => 100,
                'hardcover_price' => 200,
                'description' => 'Test description',
                'pages' => 100,
                'year' => 2024,
            ]);

        $response->assertStatus(201)
            ->assertJson(['success' => true]);

        $this->assertDatabaseHas('books', ['title' => 'Test Book']);
    }

    public function test_admin_can_delete_book(): void
    {
        $book = Book::factory()->create();

        $response = $this->withHeader('Authorization', 'Bearer ' . $this->adminToken)
            ->deleteJson("/api/admin/books/{$book->id}");

        $response->assertStatus(200)
            ->assertJson(['success' => true]);

        $this->assertDatabaseMissing('books', ['id' => $book->id]);
    }
}
