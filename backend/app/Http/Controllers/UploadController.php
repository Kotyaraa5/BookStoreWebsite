<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class UploadController extends Controller
{
    /**
     * Убирает index.php из URL storage для shared-хостинга,
     * чтобы файлы отдавались напрямую Apache, а не через Laravel.
     */
    private function storageUrl(string $path): string
    {
        $url = Storage::disk('public')->url($path);
        $url = str_replace('/index.php/storage/', '/storage/', $url);
        $url = str_replace('/api/storage/', '/storage/', $url);
        return $url;
    }

    public function upload(Request $request): JsonResponse
    {
        $request->validate([
            'file' => 'required|file|mimes:jpg,jpeg,png,pdf|max:10240',
            'type' => 'required|in:avatar,book_cover,book_pdf',
        ]);

        $file = $request->file('file');
        $type = $request->get('type');

        $path = match ($type) {
            'avatar' => 'uploads/avatars',
            'book_cover' => 'uploads/books/covers',
            'book_pdf' => 'uploads/books/pdfs',
        };

        try {
            $filename = time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
            $filePath = $file->storeAs($path, $filename, 'public');

            if (!Storage::disk('public')->exists($filePath)) {
                return response()->json([
                    'success' => false,
                    'error' => 'Файл не найден после загрузки: ' . $filePath,
                ], 500);
            }

            $url = $this->storageUrl($filePath);

            $publicStorage = public_path('storage');
            $isLink = is_link($publicStorage);
            $linkTarget = $isLink ? readlink($publicStorage) : null;
            $realPath = Storage::disk('public')->path($filePath);

            return response()->json([
                'success' => true,
                'url' => $url,
                'path' => $filePath,
                'real_path' => $realPath,
                'public_storage_is_link' => $isLink,
                'public_storage_target' => $linkTarget,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'error' => 'Ошибка сохранения файла: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function delete(Request $request): JsonResponse
    {
        $request->validate(['path' => 'required|string']);

        if (Storage::disk('public')->exists($request->get('path'))) {
            Storage::disk('public')->delete($request->get('path'));
            return response()->json(['success' => true]);
        }

        return response()->json(['success' => false, 'error' => 'Файл не найден'], 404);
    }
}
