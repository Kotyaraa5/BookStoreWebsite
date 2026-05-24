<?php

namespace App\Http\Controllers;

use App\Models\Purchase;
use App\Models\PurchaseItem;
use App\Models\CartItem;
use App\Traits\LogsActivity;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class PurchasesController extends Controller
{
    use LogsActivity;
    public function index(): JsonResponse
    {
        $purchases = Purchase::with('items.book')
            ->where('user_id', auth()->id())
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $purchases,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'type' => 'required|in:online,delivery',
            'items' => 'required|array|min:1',
            'items.*.book_id' => 'required|integer|exists:books,id',
            'items.*.type' => 'required|in:online,hardcover',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.price' => 'required|numeric|min:0',
            'total_price' => 'required|numeric|min:0',
            'delivery_info' => 'nullable|array',
        ]);

        DB::beginTransaction();
        try {
            $purchase = Purchase::create([
                'user_id' => auth()->id(),
                'total_price' => $validated['total_price'],
                'type' => $validated['type'],
                'status' => $validated['type'] === 'online' ? 'online' : 'shipping',
                'delivery_info' => $validated['delivery_info'] ?? null,
            ]);

            foreach ($validated['items'] as $item) {
                PurchaseItem::create([
                    'purchase_id' => $purchase->id,
                    'book_id' => $item['book_id'],
                    'type' => $item['type'],
                    'quantity' => $item['quantity'],
                    'price' => $item['price'],
                ]);
            }

            $cartType = $validated['type'] === 'online' ? 'online' : 'hardcover';
            CartItem::where('user_id', auth()->id())
                ->where('type', $cartType)
                ->delete();

            $this->logActivity('purchase', 'purchase', $purchase->id, [
                'total_price' => $purchase->total_price,
                'type' => $purchase->type,
                'items_count' => count($validated['items']),
            ]);

            DB::commit();

            return response()->json([
                'success' => true,
                'data' => $purchase->load('items.book'),
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'error' => 'Ошибка создания заказа',
            ], 500);
        }
    }

    public function updateStatus(Request $request, int $id): JsonResponse
    {
        $request->validate(['status' => 'required|in:online,shipping,delivered']);

        $purchase = Purchase::where('id', $id)->where('user_id', auth()->id())->first();

        if (!$purchase) {
            return response()->json(['success' => false, 'error' => 'Заказ не найден'], 404);
        }

        $purchase->update(['status' => $request->get('status')]);

        return response()->json(['success' => true, 'data' => $purchase]);
    }
}
