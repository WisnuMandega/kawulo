<?php

namespace App\Http\Controllers\Barista;

use App\Http\Controllers\Controller;
use App\Models\Transaction;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index(): JsonResponse
    {
        $userId = auth()->id();

        $todayOrders = Transaction::whereDate('created_at', today())
            ->where('user_id', $userId)
            ->count();

        $pendingOrders = Transaction::where('status', 'pending')
            ->whereDate('created_at', today())
            ->count();

        $processingOrders = Transaction::where('status', 'processing')
            ->whereDate('created_at', today())
            ->count();

        $completedOrders = Transaction::where('status', 'completed')
            ->whereDate('created_at', today())
            ->where('user_id', $userId)
            ->count();

        $todayRevenue = Transaction::where('status', 'completed')
            ->whereDate('created_at', today())
            ->where('user_id', $userId)
            ->sum('total_amount');

        $recentOrders = Transaction::with('details.menu', 'user')
            ->whereDate('created_at', today())
            ->latest()
            ->limit(10)
            ->get();

        return response()->json([
            'today_orders' => $todayOrders,
            'pending_orders' => $pendingOrders,
            'processing_orders' => $processingOrders,
            'completed_orders' => $completedOrders,
            'today_revenue' => $todayRevenue,
            'recent_orders' => $recentOrders,
        ]);
    }
}
