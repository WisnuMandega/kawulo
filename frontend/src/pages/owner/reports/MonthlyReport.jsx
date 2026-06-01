import { useState, useEffect } from 'react';
import api from '../../../api/axios';
import { formatCurrency } from '../../../utils/format';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import toast from 'react-hot-toast';

export default function MonthlyReport() {
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [data, setData] = useState(null);

  useEffect(() => { fetchReport(); }, [year, month]);

  const fetchReport = async () => { try { const res = await api.get('/owner/reports/monthly', { params: { year, month } }); setData(res.data); } catch { toast.error('Gagal'); } };

  const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-coffee-100">📅 Laporan Bulanan</h1>
        <div className="flex gap-3">
          <select value={month} onChange={(e) => setMonth(Number(e.target.value))} className="px-4 py-2 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-200 focus:outline-none focus:ring-2 focus:ring-coffee-500/50">
            {months.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
          </select>
          <select value={year} onChange={(e) => setYear(Number(e.target.value))} className="px-4 py-2 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-200 focus:outline-none focus:ring-2 focus:ring-coffee-500/50">
            {[2024, 2025, 2026].map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      </div>
      {data && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 p-5"><p className="text-sm text-coffee-400">Total Transaksi</p><p className="text-2xl font-bold text-coffee-100 mt-1">{data.total_transactions}</p></div>
            <div className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 p-5"><p className="text-sm text-coffee-400">Total Pendapatan</p><p className="text-2xl font-bold text-emerald-400 mt-1">{formatCurrency(data.total_revenue)}</p></div>
            <div className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 p-5"><p className="text-sm text-coffee-400">Total Diskon</p><p className="text-2xl font-bold text-amber-400 mt-1">{formatCurrency(data.total_discount)}</p></div>
          </div>
          <div className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 p-5">
            <h3 className="text-lg font-semibold text-coffee-200 mb-4">Pendapatan Harian</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.daily_stats}><CartesianGrid strokeDasharray="3 3" stroke="#3d2e1a" /><XAxis dataKey="date" stroke="#8B7355" tick={{ fontSize: 11 }} /><YAxis stroke="#8B7355" tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} /><Tooltip contentStyle={{ background: '#2d1f0e', border: '1px solid #6F4E37', borderRadius: '12px', color: '#f0e6d6' }} formatter={(v) => [formatCurrency(v), 'Revenue']} /><Bar dataKey="total_revenue" fill="#b47a3e" radius={[6, 6, 0, 0]} /></BarChart>
            </ResponsiveContainer>
          </div>
          <div className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 p-5">
            <h3 className="text-lg font-semibold text-coffee-200 mb-4">🏆 Top 10 Menu</h3>
            <div className="space-y-2">
              {data.top_menus?.map((m, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-coffee-800/20 last:border-0">
                  <div className="flex items-center gap-3"><span className="w-7 h-7 rounded-full bg-coffee-700/50 flex items-center justify-center text-xs font-bold text-coffee-300">{i + 1}</span><span className="text-sm text-coffee-200">{m.name}</span></div>
                  <div className="text-right"><p className="text-sm font-medium text-coffee-200">{m.total_sold} sold</p><p className="text-xs text-coffee-500">{formatCurrency(m.total_revenue)}</p></div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
