<?php

namespace App\Traits;

use App\Models\Book;

trait RecalculatesRating
{
    /**
     * Пересчитывает средний рейтинг книги на основе отзывов.
     */
    protected function recalculateBookRating(int $bookId): void
    {
        $book = Book::find($bookId);

        if (!$book) {
            return;
        }

        $average = $book->reviews()->avg('rating');

        $book->update([
            'rating' => $average !== null ? round($average, 1) : 0,
        ]);
    }
}
