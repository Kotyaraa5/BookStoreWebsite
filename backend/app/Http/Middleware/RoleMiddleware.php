<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    public function handle(Request $request, Closure $next, string $role): Response
    {
        $user = auth()->user();

        if (!$user) {
            return response()->json(['success' => false, 'error' => 'Не авторизован'], 401);
        }

        if ($role === 'admin' && !$user->isAdmin()) {
            return response()->json(['success' => false, 'error' => 'Доступ запрещен'], 403);
        }

        if ($role === 'user' && $user->isAdmin()) {
            return response()->json(['success' => false, 'error' => 'Доступ запрещен'], 403);
        }

        return $next($request);
    }
}
