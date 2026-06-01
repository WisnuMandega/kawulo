<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Laporan Harian Kawulo - {{ $date }}</title>
    <style>
        body { font-family: sans-serif; font-size: 12px; color: #333; }
        h1 { text-align: center; color: #6F4E37; margin-bottom: 5px; }
        .subtitle { text-align: center; color: #999; margin-bottom: 20px; }
        .summary { display: flex; margin-bottom: 20px; }
        .summary-item { background: #f8f4f0; padding: 10px 15px; margin-right: 10px; border-radius: 6px; }
        .summary-item .label { font-size: 10px; color: #999; }
        .summary-item .value { font-size: 16px; font-weight: bold; color: #6F4E37; }
        table { width: 100%; border-collapse: collapse; margin-top: 15px; }
        th { background: #6F4E37; color: white; padding: 8px; text-align: left; font-size: 11px; }
        td { padding: 6px 8px; border-bottom: 1px solid #eee; font-size: 11px; }
        tr:nth-child(even) { background: #faf8f6; }
        .footer { text-align: center; margin-top: 30px; font-size: 10px; color: #999; }
    </style>
</head>
<body>
    <h1>☕ Kawulo</h1>
    <p class="subtitle">Laporan Harian — {{ $date }}</p>

    <table style="width: auto; margin-bottom: 20px;">
        <tr><td><strong>Total Transaksi:</strong></td><td>{{ $total_transactions }}</td></tr>
        <tr><td><strong>Total Pendapatan:</strong></td><td>Rp {{ number_format($total_revenue, 0, ',', '.') }}</td></tr>
        <tr><td><strong>Total Diskon:</strong></td><td>Rp {{ number_format($total_discount, 0, ',', '.') }}</td></tr>
        <tr><td><strong>Rata-rata Order:</strong></td><td>Rp {{ number_format($average_order, 0, ',', '.') }}</td></tr>
    </table>

    <table>
        <thead>
            <tr>
                <th>Kode</th>
                <th>Barista</th>
                <th>Total</th>
                <th>Diskon</th>
                <th>Bayar</th>
                <th>Kembalian</th>
                <th>Status</th>
                <th>Waktu</th>
            </tr>
        </thead>
        <tbody>
            @forelse($transactions as $t)
            <tr>
                <td>{{ $t->transaction_code }}</td>
                <td>{{ $t->user->name }}</td>
                <td>Rp {{ number_format($t->total_amount, 0, ',', '.') }}</td>
                <td>Rp {{ number_format($t->discount_amount, 0, ',', '.') }}</td>
                <td>Rp {{ number_format($t->payment_amount, 0, ',', '.') }}</td>
                <td>Rp {{ number_format($t->change_amount, 0, ',', '.') }}</td>
                <td>{{ ucfirst($t->status) }}</td>
                <td>{{ $t->created_at->format('H:i:s') }}</td>
            </tr>
            @empty
            <tr><td colspan="8" style="text-align:center">Tidak ada transaksi</td></tr>
            @endforelse
        </tbody>
    </table>

    <p class="footer">Dicetak pada {{ now()->format('d/m/Y H:i:s') }} — Kawulo POS System</p>
</body>
</html>
