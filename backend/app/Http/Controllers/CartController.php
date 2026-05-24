<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Models\CartItem;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class CartController extends Controller
{
    public function index(): JsonResponse
    {
        $items = CartItem::with('book')
            ->where('user_id', auth()->id())
            ->get();

        return response()->json([
            'success' => true,
            'data' => $items,
        ]);
    }

    public function add(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'book_id' => 'required|integer|exists:books,id',
            'type' => 'required|in:online,hardcover',
            'quantity' => 'integer|min:1',
        ]);

        $cartItem = CartItem::updateOrCreate(
            [
                'user_id' => auth()->id(),
                'book_id' => $validated['book_id'],
                'type' => $validated['type'],
            ],
            [
                'quantity' => $validated['quantity'] ?? 1,
            ]
        );

        return response()->json([
            'success' => true,
            'data' => $cartItem->load('book'),
        ]);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $request->validate(['quantity' => 'required|integer|min:1']);
        
        $item = CartItem::where('id', $id)->where('user_id', auth()->id())->first();
        
        if (!$item) {
            return response()->json(['success' => false, 'error' => 'Элемент не найден'], 404);
        }

        $item->update(['quantity' => $request->get('quantity')]);
        return response()->json(['success' => true, 'data' => $item->load('book')]);
    }

    public function remove(int $id): JsonResponse
    {
        $item = CartItem::where('id', $id)->where('user_id', auth()->id())->first();
        
        if (!$item) {
            return response()->json(['success' => false, 'error' => 'Элемент не найден'], 404);
        }

        $item->delete();
        return response()->json(['success' => true]);
    }

    public function clear(): JsonResponse
    {
        CartItem::where('user_id', auth()->id())->delete();
        return response()->json(['success' => true]);
    }
}
