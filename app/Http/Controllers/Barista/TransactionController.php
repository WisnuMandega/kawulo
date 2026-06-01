<?php

namespace App\Http\Controllers\Barista;

use App\Http\Controllers\Controller;
use App\Models\Transaction;
use App\Services\TransactionService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TransactionController extends Controller
{
    public function __construct(protected TransactionService $transactionService) {}

    public function index(Request $request): JsonResponse
    {
        $query = Transaction::with('details.menu', 'user', 'promotion');

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('date')) {
            $query->whereDate('created_at', $request->date);
        } else {
            $query->whereDate('created_at', today());
        }

        return response()->json($query->latest()->paginate($request->input('per_page', 20)));
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'items' => 'required|array|min:1',
            'items.*.menu_id' => 'required|exists:menus,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.custom_notes' => 'nullable|string|max:255',
            'payment_amount' => 'required|numeric|min:0',
            'promotion_id' => 'nullable|exists:promotions,id',
            'notes' => 'nullable|string',
        ]);

        $transaction = $this->transactionService->createTransaction(
            $request->all(),
            $request->user()->id
        );

        return response()->json([
            'message' => 'Transaksi berhasil dibuat',
            'transaction' => $transaction,
        ], 201);
    }

    public function show(Transaction $transaction): JsonResponse
    {
        return response()->json([
            'transaction' => $transaction->load('details.menu', 'user', 'promotion'),
        ]);
    }

    public function updateStatus(Request $request, Transaction $transaction): JsonResponse
    {
        $request->validate([
            'status' => 'required|in:pending,processing,completed,cancelled',
        ]);

        $transaction = $this->transactionService->updateStatus($transaction, $request->status);

        return response()->json([
            'message' => 'Status transaksi berhasil diperbarui',
            'transaction' => $transaction,
        ]);
    }
}
