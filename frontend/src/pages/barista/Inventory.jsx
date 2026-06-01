import { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Search, AlertTriangle, Package } from 'lucide-react';

export default function BaristaInventory() {
  const [items, setItems] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => { fetchItems(); fetchLowStock(); }, []);

  const fetchItems = async () => { try { const res = await api.get('/barista/inventory', { params: { per_page: 50 } }); setItems(res.data.data); } catch {} };
  const fetchLowStock = async () => { try { const res = await api.get('/barista/inventory/low-stock'); setLowStock(res.data); } catch {} };

  const filtered = items.filter(i => i.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-coffee-100">📦 Inventori Bahan</h1>
      {lowStock.length > 0 && (
        <div className="rounded-2xl bg-red-900/20 border border-red-800/30 p-4">
          <div className="flex items-center gap-2 mb-3"><AlertTriangle size={18} className="text-red-400" /><h3 className="text-sm font-semibold text-red-300">Stok Menipis ({lowStock.length})</h3></div>
          <div className="flex flex-wrap gap-2">
            {lowStock.map(i => <span key={i.id} className="text-xs px-3 py-1 rounded-full bg-red-500/20 text-red-300">{i.name}: {i.current_stock} {i.unit}</span>)}
          </div>
        </div>
      )}
      <div className="relative"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-coffee-500" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari bahan..." className="w-full sm:w-80 pl-10 pr-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-200 placeholder-coffee-600 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {filtered.map(item => (
          <div key={item.id} className={`rounded-2xl border p-4 transition-all ${parseFloat(item.current_stock) <= parseFloat(item.min_stock) ? 'bg-red-900/20 border-red-800/30' : 'bg-coffee-900/50 border-coffee-800/30'}`}>
            <div className="flex items-center gap-2 mb-2"><Package size={16} className="text-coffee-400" /><h3 className="text-sm font-semibold text-coffee-100">{item.name}</h3></div>
            <p className={`text-2xl font-bold ${parseFloat(item.current_stock) <= parseFloat(item.min_stock) ? 'text-red-400' : 'text-emerald-400'}`}>{item.current_stock} <span className="text-sm text-coffee-500">{item.unit}</span></p>
            <p className="text-xs text-coffee-500 mt-1">Min: {item.min_stock} {item.unit}</p>
            {item.supplier && <p className="text-xs text-coffee-600 mt-1">{item.supplier.name}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
