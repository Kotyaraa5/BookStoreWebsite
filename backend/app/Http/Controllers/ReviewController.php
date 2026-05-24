<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Models\Purchase;
use App\Models\Review;
use App\Traits\RecalculatesRating;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    use RecalculatesRating;

    /**
     * Получить отзывы на книгу.
     */
    public function index(int $bookId): JsonResponse
    {
        $reviews = Review::with('user:id,name,avatar')
            ->where('book_id', $bookId)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $reviews,
        ]);
    }

    /**
     * Создать отзыв (только если пользователь купил книгу).
     */
    public function store(Request $request, int $bookId): JsonResponse
    {
        $user = auth()->user();

        $book = Book::find($bookId);
        if (!$book) {
            return response()->json([
                'success' => false,
                'error' => 'Книга не найдена',
            ], 404);
        }

        $hasPurchased = Purchase::where('user_id', $user->id)
            ->whereHas('items', function ($query) use ($bookId) {
                $query->where('book_id', $bookId);
            })
            ->exists();

        if (!$hasPurchased) {
            return response()->json([
                'success' => false,
                'error' => 'Вы можете оставить отзыв только после покупки книги',
            ], 403);
        }

        $existingReview = Review::where('user_id', $user->id)
            ->where('book_id', $bookId)
            ->first();

        if ($existingReview) {
            return response()->json([
                'success' => false,
                'error' => 'Вы уже оставили отзыв на эту книгу. Используйте редактирование.',
            ], 422);
        }

        $validated = $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'nullable|string|max:1000',
        ]);

        $review = Review::create([
            'user_id' => $user->id,
            'book_id' => $bookId,
            'rating' => $validated['rating'],
            'comment' => $validated['comment'] ?? null,
        ]);

        $this->recalculateBookRating($bookId);

        return response()->json([
            'success' => true,
            'data' => $review->load('user:id,name,avatar'),
        ], 201);
    }

    /**
     * Обновить свой отзыв.
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $user = auth()->user();

        $review = Review::where('id', $id)
            ->where('user_id', $user->id)
            ->first();

        if (!$review) {
            return response()->json([
                'success' => false,
                'error' => 'Отзыв не найден',
            ], 404);
        }

        $validated = $request->validate([
            'rating' => 'sometimes|integer|min:1|max:5',
            'comment' => 'nullable|string|max:1000',
        ]);

        $review->update($validated);

        $this->recalculateBookRating($review->book_id);

        return response()->json([
            'success' => true,
            'data' => $review->fresh()->load('user:id,name,avatar'),
        ]);
    }

    /**
     * Удалить отзыв (автор или admin).
     */
    public function destroy(int $id): JsonResponse
    {
        $user = auth()->user();

        $query = Review::where('id', $id);

        if (!$user->isAdmin()) {
            $query->where('user_id', $user->id);
        }

        $review = $query->first();

        if (!$review) {
            return response()->json([
                'success' => false,
                'error' => 'Отзыв не найден',
            ], 404);
        }

        $bookId = $review->book_id;
        $review->delete();

        $this->recalculateBookRating($bookId);

        return response()->json([
            'success' => true,
            'message' => 'Отзыв удалён',
        ]);
    }

    /**
     * Получить все отзывы (для админки).
     */
    public function all(): JsonResponse
    {
        $reviews = Review::with(['user:id,name,email', 'book:id,title'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $reviews,
        ]);
    }
}
