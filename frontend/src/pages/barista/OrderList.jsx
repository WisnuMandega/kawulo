import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { formatCurrency, formatDateTime } from '../../utils/format';
import Pagination from '../../components/common/Pagination';
import { Clock, CheckCircle, Loader2, XCircle, PlayCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const statusConfig = {
  pending: { label: 'Pending', icon: Clock, color: 'amber', bg: 'bg-amber-500/20 text-amber-300' },
  processing: { label: 'Diproses', icon: Loader2, color: 'blue', bg: 'bg-blue-500/20 text-blue-300' },
  completed: { label: 'Selesai', icon: CheckCircle, color: 'green', bg: 'bg-emerald-500/20 text-emerald-300' },
  cancelled: { label: 'Batal', icon: XCircle, color: 'red', bg: 'bg-red-500/20 text-red-300' },
};

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchOrders(); }, [page, statusFilter]);

  const fetchOrders = async () => {
    setLoading(true);
    try { const res = await api.get('/barista/transactions', { params: { page, status: statusFilter || undefined } }); setOrders(res.data.data); setMeta(res.data); } catch {} finally { setLoading(false); }
  };

  const updateStatus = async (id, status) => {
    try { await api.put(`/barista/transactions/${id}/status`, { status }); toast.success('Status diperbarui'); fetchOrders(); } catch { toast.error('Gagal update status'); }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-coffee-100">📋 Daftar Order</h1>
      <div className="flex gap-2">
        {['', 'pending', 'processing', 'completed', 'cancelled'].map(s => (
          <button key={s} onClick={() => { setStatusFilter(s); setPage(1); }} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${statusFilter === s ? 'bg-coffee-600 text-white' : 'bg-coffee-800/50 text-coffee-400 hover:text-coffee-200'}`}>{s ? statusConfig[s].label : 'Semua'}</button>
        ))}
      </div>
      <div className="space-y-3">
        {orders.map((order) => {
          const cfg = statusConfig[order.status];
          return (
            <div key={order.id} className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 p-5 hover:border-coffee-600/30 transition-all">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm font-mono text-coffee-300">{order.transaction_code}</p>
                  <p className="text-xs text-coffee-500">{formatDateTime(order.created_at)} • {order.user?.name}</p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${cfg.bg}`}>{cfg.label}</span>
              </div>
              <div className="space-y-1 mb-3">
                {order.details?.map((d, i) => (
                  <div key={i} className="flex justify-between text-sm"><span className="text-coffee-400">{d.quantity}x {d.menu?.name} {d.custom_notes && <span className="text-coffee-600">({d.custom_notes})</span>}</span><span className="text-coffee-300">{formatCurrency(d.subtotal)}</span></div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-coffee-800/30">
                <p className="text-lg font-bold text-coffee-200">{formatCurrency(order.total_amount)}</p>
                <div className="flex gap-2">
                  {order.status === 'pending' && <button onClick={() => updateStatus(order.id, 'processing')} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600/20 text-blue-300 text-sm hover:bg-blue-600/30 transition-colors"><PlayCircle size={14} /> Proses</button>}
                  {order.status === 'processing' && <button onClick={() => updateStatus(order.id, 'completed')} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600/20 text-emerald-300 text-sm hover:bg-emerald-600/30 transition-colors"><CheckCircle size={14} /> Selesai</button>}
                  {(order.status === 'pending' || order.status === 'processing') && <button onClick={() => updateStatus(order.id, 'cancelled')} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-600/20 text-red-300 text-sm hover:bg-red-600/30 transition-colors"><XCircle size={14} /> Batal</button>}
                </div>
              </div>
            </div>
          );
        })}
        {orders.length === 0 && <div className="text-center py-10 text-coffee-500">Tidak ada order</div>}
      </div>
      <Pagination meta={meta} onPageChange={setPage} />
    </div>
  );
}
