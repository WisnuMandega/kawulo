<?php

namespace App\Services;

use App\Models\Transaction;
use App\Models\TransactionDetail;
use App\Models\Promotion;
use App\Models\ActivityLog;
use Illuminate\Support\Facades\DB;

class TransactionService
{
    public function __construct(
        protected StockService $stockService
    ) {}

    public function createTransaction(array $data, int $userId): Transaction
    {
        return DB::transaction(function () use ($data, $userId) {
            // Calculate subtotal
            $subtotal = 0;
            foreach ($data['items'] as $item) {
                $menu = \App\Models\Menu::findOrFail($item['menu_id']);
                $subtotal += $menu->price * $item['quantity'];
            }

            // Apply promotion
            $discountAmount = 0;
            $promotionId = null;

            if (!empty($data['promotion_id'])) {
                $promotion = Promotion::find($data['promotion_id']);
                if ($promotion && $promotion->isValid()) {
                    $discountAmount = $promotion->calculateDiscount($subtotal);
                    $promotionId = $promotion->id;
                }
            }

            $totalAmount = $subtotal - $discountAmount;
            $paymentAmount = $data['payment_amount'];
            $changeAmount = $paymentAmount - $totalAmount;

            // Create transaction
            $transaction = Transaction::create([
                'user_id' => $userId,
                'transaction_code' => Transaction::generateCode(),
                'subtotal' => $subtotal,
                'discount_amount' => $discountAmount,
                'promotion_id' => $promotionId,
                'total_amount' => $totalAmount,
                'payment_method' => 'cash',
                'payment_amount' => $paymentAmount,
                'change_amount' => $changeAmount,
                'status' => 'pending',
                'notes' => $data['notes'] ?? null,
            ]);

            // Create details
            foreach ($data['items'] as $item) {
                $menu = \App\Models\Menu::find($item['menu_id']);
                TransactionDetail::create([
                    'transaction_id' => $transaction->id,
                    'menu_id' => $item['menu_id'],
                    'quantity' => $item['quantity'],
                    'unit_price' => $menu->price,
                    'subtotal' => $menu->price * $item['quantity'],
                    'custom_notes' => $item['custom_notes'] ?? null,
                ]);
            }

            // Deduct stock
            $this->stockService->deductStock($data['items'], $userId);

            // Log activity
            ActivityLog::log('create_transaction', "Created transaction {$transaction->transaction_code}", $transaction);

            return $transaction->load('details.menu', 'user', 'promotion');
        });
    }

    public function updateStatus(Transaction $transaction, string $status): Transaction
    {
        $transaction->update(['status' => $status]);

        ActivityLog::log('update_status', "Updated transaction {$transaction->transaction_code} to {$status}", $transaction);

        return $transaction->fresh(['details.menu', 'user', 'promotion']);
    }
}
