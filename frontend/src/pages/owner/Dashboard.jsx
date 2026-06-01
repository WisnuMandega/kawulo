import { useState, useEffect } from 'react';
import api from '../../api/axios';
import StatCard from '../../components/common/StatCard';
import { StatCardSkeleton } from '../../components/common/Skeleton';
import { formatCurrency } from '../../utils/format';
import { DollarSign, ShoppingCart, Coffee, AlertTriangle, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import toast from 'react-hot-toast';

export default function OwnerDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get('/owner/dashboard');
      setData(res.data);
    } catch (err) {
      toast.error('Gagal memuat dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-coffee-100">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-coffee-100">📊 Dashboard Owner</h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Pendapatan Hari Ini"
          value={formatCurrency(data?.today_revenue || 0)}
          icon={DollarSign}
          color="green"
        />
        <StatCard
          label="Pendapatan Bulan Ini"
          value={formatCurrency(data?.monthly_revenue || 0)}
          icon={TrendingUp}
          color="coffee"
        />
        <StatCard
          label="Transaksi Hari Ini"
          value={data?.today_transactions || 0}
          icon={ShoppingCart}
          color="blue"
        />
        <StatCard
          label="Total Menu"
          value={data?.total_menus || 0}
          icon={Coffee}
          color="amber"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <div className="lg:col-span-2 rounded-2xl bg-coffee-900/50 border border-coffee-800/30 p-5">
          <h3 className="text-lg font-semibold text-coffee-200 mb-4">📈 Grafik Penjualan 7 Hari</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data?.sales_chart || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#3d2e1a" />
              <XAxis dataKey="date" stroke="#8B7355" tick={{ fontSize: 12 }} />
              <YAxis stroke="#8B7355" tick={{ fontSize: 12 }} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ background: '#2d1f0e', border: '1px solid #6F4E37', borderRadius: '12px', color: '#f0e6d6' }}
                formatter={(value) => [formatCurrency(value), 'Revenue']}
              />
              <Bar dataKey="revenue" fill="url(#coffeeGradient)" radius={[6, 6, 0, 0]} />
              <defs>
                <linearGradient id="coffeeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#b47a3e" />
                  <stop offset="100%" stopColor="#6F4E37" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Menus */}
        <div className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 p-5">
          <h3 className="text-lg font-semibold text-coffee-200 mb-4">🏆 Menu Terlaris</h3>
          <div className="space-y-3">
            {data?.top_menus?.map((menu, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-coffee-800/30 last:border-0">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-coffee-700/50 flex items-center justify-center text-xs font-bold text-coffee-300">
                    {i + 1}
                  </span>
                  <span className="text-sm text-coffee-200">{menu.name}</span>
                </div>
                <span className="text-xs text-coffee-400">{menu.total_sold} sold</span>
              </div>
            ))}
            {(!data?.top_menus || data.top_menus.length === 0) && (
              <p className="text-sm text-coffee-500 text-center py-4">Belum ada data</p>
            )}
          </div>
        </div>
      </div>

      {/* Low Stock Alert */}
      {data?.low_stock?.length > 0 && (
        <div className="rounded-2xl bg-red-900/20 border border-red-800/30 p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="text-red-400" size={20} />
            <h3 className="text-lg font-semibold text-red-300">⚠️ Stok Menipis</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {data.low_stock.map((ing) => (
              <div key={ing.id} className="flex items-center justify-between p-3 rounded-xl bg-red-900/20 border border-red-800/20">
                <div>
                  <p className="text-sm font-medium text-red-200">{ing.name}</p>
                  <p className="text-xs text-red-400">Min: {ing.min_stock} {ing.unit}</p>
                </div>
                <span className="text-lg font-bold text-red-300">{ing.current_stock} {ing.unit}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
