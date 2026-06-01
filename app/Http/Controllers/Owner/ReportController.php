<?php

namespace App\Http\Controllers\Owner;

use App\Http\Controllers\Controller;
use App\Services\ReportService;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReportController extends Controller
{
    public function __construct(protected ReportService $reportService) {}

    public function daily(Request $request): JsonResponse
    {
        $date = $request->input('date', today()->toDateString());
        return response()->json($this->reportService->getDailyReport($date));
    }

    public function monthly(Request $request): JsonResponse
    {
        $year = $request->input('year', now()->year);
        $month = $request->input('month', now()->month);
        return response()->json($this->reportService->getMonthlyReport($year, $month));
    }

    public function exportPdf(Request $request)
    {
        $date = $request->input('date', today()->toDateString());
        $data = $this->reportService->getDailyReport($date);

        $pdf = Pdf::loadView('reports.daily', $data);
        return $pdf->download("laporan-harian-{$date}.pdf");
    }

    public function exportExcel(Request $request)
    {
        $date = $request->input('date', today()->toDateString());
        $data = $this->reportService->getDailyReport($date);

        $filename = "laporan-harian-{$date}.csv";
        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => "attachment; filename={$filename}",
        ];

        $callback = function () use ($data) {
            $file = fopen('php://output', 'w');
            fputcsv($file, ['Kode', 'Barista', 'Total', 'Diskon', 'Bayar', 'Kembalian', 'Status', 'Waktu']);

            foreach ($data['transactions'] as $t) {
                fputcsv($file, [
                    $t->transaction_code,
                    $t->user->name,
                    $t->total_amount,
                    $t->discount_amount,
                    $t->payment_amount,
                    $t->change_amount,
                    $t->status,
                    $t->created_at->format('H:i:s'),
                ]);
            }
            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }
}
