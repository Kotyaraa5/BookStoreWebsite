<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Models\Favorite;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class FavoritesController extends Controller
{
    public function index(): JsonResponse
    {
        $favorites = Favorite::with('book')
            ->where('user_id', auth()->id())
            ->get()
            ->pluck('book');

        return response()->json([
            'success' => true,
            'data' => $favorites,
        ]);
    }

    public function toggle(Request $request): JsonResponse
    {
        $request->validate(['book_id' => 'required|integer|exists:books,id']);
        $bookId = $request->get('book_id');
        $userId = auth()->id();

        $favorite = Favorite::where('user_id', $userId)->where('book_id', $bookId)->first();

        if ($favorite) {
            $favorite->delete();
            return response()->json(['success' => true, 'is_favorite' => false]);
        }

        Favorite::create(['user_id' => $userId, 'book_id' => $bookId]);
        return response()->json(['success' => true, 'is_favorite' => true]);
    }

    public function check(int $bookId): JsonResponse
    {
        $isFavorite = Favorite::where('user_id', auth()->id())
            ->where('book_id', $bookId)
            ->exists();

        return response()->json(['success' => true, 'is_favorite' => $isFavorite]);
    }
}
