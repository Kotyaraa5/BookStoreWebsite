<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Models\Category;
use App\Traits\LogsActivity;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class BooksController extends Controller
{
    use LogsActivity;

    /**
     * Убирает index.php из URL storage для shared-хостинга.
     */
    private function storageUrl(string $path): string
    {
        $url = Storage::disk('public')->url($path);
        $url = str_replace('/index.php/storage/', '/storage/', $url);
        $url = str_replace('/api/storage/', '/storage/', $url);
        return $url;
    }

    /**
     * @OA\Get(
     *     path="/books",
     *     summary="Получить список книг",
     *     tags={"Books"},
     *     @OA\Parameter(name="search", in="query", description="Поиск по названию или автору"),
     *     @OA\Parameter(name="category", in="query", description="Фильтр по категории"),
     *     @OA\Parameter(name="is_recommended", in="query", @OA\Schema(type="boolean")),
     *     @OA\Parameter(name="is_new", in="query", @OA\Schema(type="boolean")),
     *     @OA\Parameter(name="page", in="query", @OA\Schema(type="integer")),
     *     @OA\Response(response=200, description="Список книг с пагинацией")
     * )
     */
    public function index(Request $request): JsonResponse
    {
        $query = Book::with('category');

        if ($request->has('search')) {
            $search = $request->get('search');
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('author', 'like', "%{$search}%");
            });
        }

        if ($request->has('category')) {
            $query->whereHas('category', function ($q) use ($request) {
                $q->where('name', $request->get('category'));
            });
        }

        if ($request->has('is_recommended')) {
            $query->where('is_recommended', $request->boolean('is_recommended'));
        }

        if ($request->has('is_new')) {
            $query->where('is_new', $request->boolean('is_new'));
        }

        $perPage = min($request->get('per_page', 12), 100);
        $books = $query->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => $books,
        ]);
    }

    /**
     * @OA\Get(
     *     path="/books/{id}",
     *     summary="Получить книгу по ID",
     *     tags={"Books"},
     *     @OA\Parameter(name="id", in="path", required=true, @OA\Schema(type="integer")),
     *     @OA\Response(response=200, description="Данные книги"),
     *     @OA\Response(response=404, description="Книга не найдена")
     * )
     */
    public function show(int $id): JsonResponse
    {
        $book = Book::with(['category', 'reviews.user:id,name,avatar'])->find($id);

        if (!$book) {
            return response()->json([
                'success' => false,
                'error' => 'Книга не найдена',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $book,
        ]);
    }

    /**
     * @OA\Get(
     *     path="/categories",
     *     summary="Получить список категорий",
     *     tags={"Books"},
     *     @OA\Response(response=200, description="Список категорий")
     * )
     */
    public function categories(): JsonResponse
    {
        $categories = Category::all();

        return response()->json([
            'success' => true,
            'data' => $categories,
        ]);
    }

    /**
     * @OA\Post(
     *     path="/admin/books",
     *     summary="Создать книгу (Admin)",
     *     tags={"Admin"},
     *     security={{"bearerAuth":{}}},
     *     @OA\Response(response=201, description="Книга создана"),
     *     @OA\Response(response=403, description="Доступ запрещен")
     * )
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'category_id' => 'required|integer|exists:categories,id',
            'online_price' => 'required|numeric|min:0',
            'hardcover_price' => 'required|numeric|min:0',
            'rating' => 'nullable|numeric|min:0|max:5',
            'description' => 'required|string',
            'pages' => 'required|integer|min:1',
            'year' => 'required|integer',
            'is_recommended' => 'boolean',
            'is_new' => 'boolean',
            'cover' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
            'pdf' => 'nullable|file|mimes:pdf|max:10240',
        ]);

        $data = $validated;

        if ($request->hasFile('cover')) {
            $path = $request->file('cover')->store('uploads/books/covers', 'public');
            $data['cover'] = $this->storageUrl($path);
        }

        if ($request->hasFile('pdf')) {
            $path = $request->file('pdf')->store('uploads/books/pdfs', 'public');
            $data['pdf_file'] = $this->storageUrl($path);
        }

        $book = Book::create($data);

        $this->logActivity('add_book', 'book', $book->id, [
            'title' => $book->title,
            'author' => $book->author,
        ]);

        return response()->json([
            'success' => true,
            'data' => $book,
        ], 201);
    }

    /**
     * @OA\Put(
     *     path="/admin/books/{id}",
     *     summary="Обновить книгу (Admin)",
     *     tags={"Admin"},
     *     security={{"bearerAuth":{}}},
     *     @OA\Response(response=200, description="Книга обновлена"),
     *     @OA\Response(response=404, description="Книга не найдена")
     * )
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $book = Book::find($id);

        if (!$book) {
            return response()->json([
                'success' => false,
                'error' => 'Книга не найдена',
            ], 404);
        }

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'author' => 'sometimes|string|max:255',
            'category_id' => 'sometimes|integer|exists:categories,id',
            'online_price' => 'sometimes|numeric|min:0',
            'hardcover_price' => 'sometimes|numeric|min:0',
            'rating' => 'nullable|numeric|min:0|max:5',
            'description' => 'sometimes|string',
            'pages' => 'sometimes|integer|min:1',
            'year' => 'sometimes|integer',
            'is_recommended' => 'boolean',
            'is_new' => 'boolean',
            'cover' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
            'pdf' => 'nullable|file|mimes:pdf|max:10240',
        ]);

        $data = $validated;

        if ($request->hasFile('cover')) {
            if ($book->cover) {
                $oldPath = preg_replace('#^.*?/storage/#', '', parse_url($book->cover, PHP_URL_PATH) ?? '');
                Storage::disk('public')->delete($oldPath);
            }
            $path = $request->file('cover')->store('uploads/books/covers', 'public');
            $data['cover'] = $this->storageUrl($path);
        }

        if ($request->hasFile('pdf')) {
            if ($book->pdf_file) {
                $oldPath = preg_replace('#^.*?/storage/#', '', parse_url($book->pdf_file, PHP_URL_PATH) ?? '');
                Storage::disk('public')->delete($oldPath);
            }
            $path = $request->file('pdf')->store('uploads/books/pdfs', 'public');
            $data['pdf_file'] = $this->storageUrl($path);
        }

        $book->update($data);

        $this->logActivity('update_book', 'book', $book->id, [
            'title' => $book->title,
            'changes' => $data,
        ]);

        return response()->json([
            'success' => true,
            'data' => $book,
        ]);
    }

    /**
     * @OA\Delete(
     *     path="/admin/books/{id}",
     *     summary="Удалить книгу (Admin)",
     *     tags={"Admin"},
     *     security={{"bearerAuth":{}}},
     *     @OA\Response(response=200, description="Книга удалена"),
     *     @OA\Response(response=404, description="Книга не найдена")
     * )
     */
    public function destroy(int $id): JsonResponse
    {
        $book = Book::find($id);

        if (!$book) {
            return response()->json([
                'success' => false,
                'error' => 'Книга не найдена',
            ], 404);
        }

        if ($book->cover) {
            $path = preg_replace('#^.*?/storage/#', '', parse_url($book->cover, PHP_URL_PATH) ?? '');
            Storage::disk('public')->delete($path);
        }
        if ($book->pdf_file) {
            $path = preg_replace('#^.*?/storage/#', '', parse_url($book->pdf_file, PHP_URL_PATH) ?? '');
            Storage::disk('public')->delete($path);
        }

        $this->logActivity('delete_book', 'book', $book->id, [
            'title' => $book->title,
        ]);

        $book->delete();

        return response()->json([
            'success' => true,
            'message' => 'Книга удалена',
        ]);
    }
}
