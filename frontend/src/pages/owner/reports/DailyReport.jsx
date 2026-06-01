import { useState, useEffect } from 'react';
import api from '../../../api/axios';
import { formatCurrency, formatDate, formatDateTime } from '../../../utils/format';
import { FileDown, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

export default function DailyReport() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchReport(); }, [date]);

  const fetchReport = async () => {
    setLoading(true);
    try { const res = await api.get('/owner/reports/daily', { params: { date } }); setData(res.data); } catch { toast.error('Gagal memuat laporan'); } finally { setLoading(false); }
  };

 const exportPdf = () => {

window.open(

`http://127.0.0.1:8000/owner/reports/export-pdf?date=${date}`,

"_blank"

);

};

const exportExcel = () => {

window.open(

`http://127.0.0.1:8000/owner/reports/export-excel?date=${date}`,

"_blank"

);

};

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-coffee-100">📊 Laporan Harian</h1>
        <div className="flex items-center gap-3">
          <div className="relative"><Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-coffee-500" /><input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="pl-10 pr-4 py-2 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-200 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
          <button onClick={exportPdf} className="flex items-center gap-1 px-3 py-2 rounded-xl bg-red-600/20 text-red-300 hover:bg-red-600/30 text-sm font-medium"><FileDown size={16} /> PDF</button>
          <button onClick={exportExcel} className="flex items-center gap-1 px-3 py-2 rounded-xl bg-emerald-600/20 text-emerald-300 hover:bg-emerald-600/30 text-sm font-medium"><FileDown size={16} /> Excel</button>
        </div>
      </div>
      {data && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 p-5"><p className="text-sm text-coffee-400">Total Transaksi</p><p className="text-2xl font-bold text-coffee-100 mt-1">{data.total_transactions}</p></div>
            <div className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 p-5"><p className="text-sm text-coffee-400">Total Pendapatan</p><p className="text-2xl font-bold text-emerald-400 mt-1">{formatCurrency(data.total_revenue)}</p></div>
            <div className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 p-5"><p className="text-sm text-coffee-400">Rata-rata Order</p><p className="text-2xl font-bold text-coffee-100 mt-1">{formatCurrency(data.average_order)}</p></div>
          </div>
          <div className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 overflow-hidden overflow-x-auto">
            <table className="w-full"><thead><tr className="border-b border-coffee-800/50">
              <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Kode</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Barista</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Total</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Status</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Waktu</th>
            </tr></thead><tbody>
              {data.transactions?.map((t) => (
                <tr key={t.id} className="border-b border-coffee-800/20 hover:bg-coffee-800/20">
                  <td className="px-5 py-3 text-sm text-coffee-200 font-mono">{t.transaction_code}</td>
                  <td className="px-5 py-3 text-sm text-coffee-300">{t.user?.name}</td>
                  <td className="px-5 py-3 text-sm text-coffee-200 font-medium">{formatCurrency(t.total_amount)}</td>
                  <td className="px-5 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${t.status === 'completed' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>{t.status}</span></td>
                  <td className="px-5 py-3 text-sm text-coffee-500">{formatDateTime(t.created_at)}</td>
                </tr>
              ))}
            </tbody></table>
          </div>
        </>
      )}
    </div>
  );
}
