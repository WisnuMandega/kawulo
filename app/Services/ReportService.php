<?php

namespace App\Services;

use App\Models\Transaction;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class ReportService
{
    public function getDailyReport(string $date): array
    {
        $transactions = Transaction::with('details.menu', 'user')
            ->whereDate('created_at', $date)
            ->where('status', 'completed')
            ->get();

        return [
            'date' => $date,
            'total_transactions' => $transactions->count(),
            'total_revenue' => $transactions->sum('total_amount'),
            'total_discount' => $transactions->sum('discount_amount'),
            'average_order' => $transactions->count() > 0
                ? round($transactions->sum('total_amount') / $transactions->count(), 2)
                : 0,
            'transactions' => $transactions,
        ];
    }

    public function getMonthlyReport(int $year, int $month): array
    {
        $startDate = Carbon::create($year, $month, 1)->startOfMonth();
        $endDate = $startDate->copy()->endOfMonth();

        $dailyStats = Transaction::where('status', 'completed')
            ->whereBetween('created_at', [$startDate, $endDate])
            ->select(
                DB::raw('DATE(created_at) as date'),
                DB::raw('COUNT(*) as total_transactions'),
                DB::raw('SUM(total_amount) as total_revenue'),
                DB::raw('SUM(discount_amount) as total_discount'),
            )
            ->groupBy(DB::raw('DATE(created_at)'))
            ->orderBy('date')
            ->get();

        $topMenus = DB::table('transaction_details')
            ->join('transactions', 'transactions.id', '=', 'transaction_details.transaction_id')
            ->join('menus', 'menus.id', '=', 'transaction_details.menu_id')
            ->where('transactions.status', 'completed')
            ->whereBetween('transactions.created_at', [$startDate, $endDate])
            ->select(
                'menus.name',
                DB::raw('SUM(transaction_details.quantity) as total_sold'),
                DB::raw('SUM(transaction_details.subtotal) as total_revenue'),
            )
            ->groupBy('menus.id', 'menus.name')
            ->orderByDesc('total_sold')
            ->limit(10)
            ->get();

        return [
            'year' => $year,
            'month' => $month,
            'daily_stats' => $dailyStats,
            'top_menus' => $topMenus,
            'total_revenue' => $dailyStats->sum('total_revenue'),
            'total_transactions' => $dailyStats->sum('total_transactions'),
            'total_discount' => $dailyStats->sum('total_discount'),
        ];
    }
}
