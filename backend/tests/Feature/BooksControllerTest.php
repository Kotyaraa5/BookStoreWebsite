<?php

namespace Tests\Feature;

use App\Models\Book;
use App\Models\Category;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BooksControllerTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(\Database\Seeders\CategorySeeder::class);
    }

    public function test_can_list_books(): void
    {
        Book::factory()->count(5)->create();

        $response = $this->getJson('/api/books');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'success',
                'data' => [
                    'data' => [
                        '*' => ['id', 'title', 'author', 'online_price', 'hardcover_price']
                    ]
                ]
            ]);
    }

    public function test_can_filter_books_by_category(): void
    {
        $category = Category::first();
        Book::factory()->create(['category_id' => $category->id]);
        Book::factory()->create();

        $response = $this->getJson("/api/books?category={$category->name}");

        $response->assertStatus(200)
            ->assertJsonCount(1, 'data.data');
    }

    public function test_can_search_books(): void
    {
        Book::factory()->create(['title' => 'Unique Book Title']);
        Book::factory()->create(['title' => 'Another Book']);

        $response = $this->getJson('/api/books?search=Unique');

        $response->assertStatus(200)
            ->assertJsonCount(1, 'data.data');
    }

    public function test_can_show_book(): void
    {
        $book = Book::factory()->create();

        $response = $this->getJson("/api/books/{$book->id}");

        $response->assertStatus(200)
            ->assertJson(['success' => true])
            ->assertJsonPath('data.id', $book->id);
    }

    public function test_show_returns_404_for_missing_book(): void
    {
        $response = $this->getJson('/api/books/99999');

        $response->assertStatus(404)
            ->assertJson(['success' => false]);
    }

    public function test_can_list_categories(): void
    {
        $response = $this->getJson('/api/categories');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'success',
                'data' => [
                    '*' => ['id', 'name', 'slug']
                ]
            ]);
    }
}
