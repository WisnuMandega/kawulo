import { useState, useEffect } from 'react';
import api from '../../../api/axios';
import Pagination from '../../../components/common/Pagination';
import { formatDateTime } from '../../../utils/format';
import { History, ArrowUpCircle, ArrowDownCircle, Search } from 'lucide-react';

export default function StockHistory() {
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);
  const [typeFilter, setTypeFilter] = useState('');

  useEffect(() => { fetchHistory(); }, [page, typeFilter]);

  const fetchHistory = async () => {
    try { const res = await api.get('/owner/stock-history', { params: { page, type: typeFilter || undefined } }); setItems(res.data.data); setMeta(res.data); } catch {}
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-coffee-100">📋 Riwayat Stok</h1>
      <div className="flex gap-3">
        <select value={typeFilter} onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }} className="px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-200 focus:outline-none focus:ring-2 focus:ring-coffee-500/50">
          <option value="">Semua Tipe</option><option value="in">Masuk</option><option value="out">Keluar</option><option value="adjustment">Adjustment</option>
        </select>
      </div>
      <div className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 overflow-hidden overflow-x-auto">
        <table className="w-full"><thead><tr className="border-b border-coffee-800/50">
          <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Tipe</th>
          <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Bahan</th>
          <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Jumlah</th>
          <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">User</th>
          <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Catatan</th>
          <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Waktu</th>
        </tr></thead><tbody>
          {items.map((h) => (
            <tr key={h.id} className="border-b border-coffee-800/20 hover:bg-coffee-800/20 transition-colors">
              <td className="px-5 py-3">{h.type === 'in' ? <span className="flex items-center gap-1 text-emerald-400 text-sm"><ArrowUpCircle size={14} /> Masuk</span> : h.type === 'out' ? <span className="flex items-center gap-1 text-red-400 text-sm"><ArrowDownCircle size={14} /> Keluar</span> : <span className="text-amber-400 text-sm">Adj</span>}</td>
              <td className="px-5 py-3 text-sm text-coffee-200">{h.ingredient?.name}</td>
              <td className="px-5 py-3 text-sm font-bold text-coffee-200">{h.quantity}</td>
              <td className="px-5 py-3 text-sm text-coffee-400">{h.user?.name}</td>
              <td className="px-5 py-3 text-sm text-coffee-500 max-w-[200px] truncate">{h.note || '-'}</td>
              <td className="px-5 py-3 text-sm text-coffee-500">{formatDateTime(h.created_at)}</td>
            </tr>
          ))}
          {items.length === 0 && <tr><td colSpan={6} className="px-5 py-10 text-center text-coffee-500">Belum ada riwayat</td></tr>}
        </tbody></table>
      </div>
      <Pagination meta={meta} onPageChange={setPage} />
    </div>
  );
}
