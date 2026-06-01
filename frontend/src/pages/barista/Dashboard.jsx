import { useState, useEffect } from 'react';
import api from '../../api/axios';
import StatCard from '../../components/common/StatCard';
import { formatCurrency, formatTime } from '../../utils/format';
import { ShoppingCart, Clock, CheckCircle, DollarSign, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function BaristaDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchDashboard(); }, []);

  const fetchDashboard = async () => {
    try { const res = await api.get('/barista/dashboard'); setData(res.data); } catch { toast.error('Gagal memuat'); } finally { setLoading(false); }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="animate-spin text-coffee-400" size={32} /></div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-coffee-100">☕ Dashboard Barista</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Order Hari Ini" value={data?.today_orders || 0} icon={ShoppingCart} color="coffee" />
        <StatCard label="Pending" value={data?.pending_orders || 0} icon={Clock} color="amber" />
        <StatCard label="Selesai" value={data?.completed_orders || 0} icon={CheckCircle} color="green" />
        <StatCard label="Pendapatan" value={formatCurrency(data?.today_revenue || 0)} icon={DollarSign} color="blue" />
      </div>
      <div className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 p-5">
        <h3 className="text-lg font-semibold text-coffee-200 mb-4">📋 Order Terbaru</h3>
        <div className="space-y-3">
          {data?.recent_orders?.map((o) => (
            <div key={o.id} className="flex items-center justify-between p-3 rounded-xl bg-coffee-800/30 hover:bg-coffee-800/50 transition-colors">
              <div>
                <p className="text-sm font-mono text-coffee-300">{o.transaction_code}</p>
                <p className="text-xs text-coffee-500">{o.details?.length} item • {formatTime(o.created_at)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-coffee-200">{formatCurrency(o.total_amount)}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full ${o.status === 'completed' ? 'bg-emerald-500/20 text-emerald-300' : o.status === 'processing' ? 'bg-blue-500/20 text-blue-300' : o.status === 'pending' ? 'bg-amber-500/20 text-amber-300' : 'bg-red-500/20 text-red-300'}`}>{o.status}</span>
              </div>
            </div>
          ))}
          {(!data?.recent_orders || data.recent_orders.length === 0) && <p className="text-sm text-coffee-500 text-center py-4">Belum ada order hari ini</p>}
        </div>
      </div>
    </div>
  );
}
