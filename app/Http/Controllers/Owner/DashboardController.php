<?php

namespace App\Http\Controllers\Owner;

use App\Http\Controllers\Controller;
use App\Models\Ingredient;
use App\Models\Menu;
use App\Models\Transaction;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index(): JsonResponse
    {
        // Total revenue today
        $todayRevenue = Transaction::whereDate('created_at', today())
            ->where('status', 'completed')
            ->sum('total_amount');

        // Total revenue this month
        $monthlyRevenue = Transaction::whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->where('status', 'completed')
            ->sum('total_amount');

        // Total transactions today
        $todayTransactions = Transaction::whereDate('created_at', today())
            ->where('status', 'completed')
            ->count();

        // Total menu items
        $totalMenus = Menu::count();

        // Top selling menus (this month)
        $topMenus = DB::table('transaction_details')
            ->join('transactions', 'transactions.id', '=', 'transaction_details.transaction_id')
            ->join('menus', 'menus.id', '=', 'transaction_details.menu_id')
            ->where('transactions.status', 'completed')
            ->whereMonth('transactions.created_at', now()->month)
            ->select(
                'menus.name',
                'menus.image',
                DB::raw('SUM(transaction_details.quantity) as total_sold'),
                DB::raw('SUM(transaction_details.subtotal) as total_revenue'),
            )
            ->groupBy('menus.id', 'menus.name', 'menus.image')
            ->orderByDesc('total_sold')
            ->limit(5)
            ->get();

        // Sales chart data (last 7 days)
        $salesChart = Transaction::where('status', 'completed')
            ->whereBetween('created_at', [now()->subDays(6)->startOfDay(), now()->endOfDay()])
            ->select(
                DB::raw('DATE(created_at) as date'),
                DB::raw('SUM(total_amount) as revenue'),
                DB::raw('COUNT(*) as transactions'),
            )
            ->groupBy(DB::raw('DATE(created_at)'))
            ->orderBy('date')
            ->get();

        // Low stock ingredients
        $lowStock = Ingredient::with('supplier')
            ->whereColumn('current_stock', '<=', 'min_stock')
            ->get();

        return response()->json([
            'today_revenue' => $todayRevenue,
            'monthly_revenue' => $monthlyRevenue,
            'today_transactions' => $todayTransactions,
            'total_menus' => $totalMenus,
            'top_menus' => $topMenus,
            'sales_chart' => $salesChart,
            'low_stock' => $lowStock,
        ]);
    }
}
