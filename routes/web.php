<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Owner\ReportController;

Route::get('/', function () {
    return view('reports.daily', [
        'date' => today()->toDateString(),
        'total_transactions' => 0,
        'total_revenue' => 0,
        'total_discount' => 0,
        'average_order' => 0,
        'transactions' => []
    ]);
    
});

Route::get(
'/owner/reports/export-pdf',
[ReportController::class,'exportPdf']
);

Route::get(
'/owner/reports/export-excel',
[ReportController::class,'exportExcel']
);