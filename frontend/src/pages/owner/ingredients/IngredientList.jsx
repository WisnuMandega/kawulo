import { useState, useEffect } from 'react';
import api from '../../../api/axios';
import Modal from '../../../components/common/Modal';
import ConfirmModal from '../../../components/common/ConfirmModal';
import Pagination from '../../../components/common/Pagination';
import { Plus, Pencil, Trash2, Search, PackagePlus, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function IngredientList() {
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState(null);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [lowOnly, setLowOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [showStock, setShowStock] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);
  const [stockItem, setStockItem] = useState(null);
  const [form, setForm] = useState({ name: '', unit: 'gram', supplier_id: '', current_stock: 0, min_stock: 0, price_per_unit: 0 });
  const [stockForm, setStockForm] = useState({ quantity: '', note: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchItems(); }, [page, search, lowOnly]);
  useEffect(() => { fetchSuppliers(); }, []);

  const fetchItems = async () => {
    setLoading(true);
    try { const res = await api.get('/owner/ingredients', { params: { page, search, low_stock: lowOnly || undefined } }); setItems(res.data.data); setMeta(res.data); } catch { toast.error('Gagal memuat'); } finally { setLoading(false); }
  };

  const fetchSuppliers = async () => { try { const res = await api.get('/owner/suppliers/all'); setSuppliers(res.data); } catch {} };

  const openCreate = () => { setEditItem(null); setForm({ name: '', unit: 'gram', supplier_id: '', current_stock: 0, min_stock: 0, price_per_unit: 0 }); setShowForm(true); };
  const openEdit = (item) => { setEditItem(item); setForm({ name: item.name, unit: item.unit, supplier_id: item.supplier_id || '', min_stock: item.min_stock, price_per_unit: item.price_per_unit }); setShowForm(true); };
  const openAddStock = (item) => { setStockItem(item); setStockForm({ quantity: '', note: '' }); setShowStock(true); };

  const handleSave = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      if (editItem) { await api.put(`/owner/ingredients/${editItem.id}`, form); toast.success('Berhasil diperbarui'); }
      else { await api.post('/owner/ingredients', form); toast.success('Berhasil ditambahkan'); }
      setShowForm(false); fetchItems();
    } catch (err) { toast.error(err.response?.data?.message || 'Gagal'); } finally { setSaving(false); }
  };

  const handleAddStock = async (e) => {
    e.preventDefault(); setSaving(true);
    try { await api.post(`/owner/ingredients/${stockItem.id}/add-stock`, stockForm); toast.success('Stok ditambahkan'); setShowStock(false); fetchItems(); }
    catch { toast.error('Gagal menambah stok'); } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await api.delete(`/owner/ingredients/${deleteItem.id}`); toast.success('Berhasil dihapus'); setDeleteItem(null); fetchItems(); } catch { toast.error('Gagal menghapus'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-coffee-100">📦 Bahan Baku</h1>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-coffee-600 to-coffee-700 text-white font-medium hover:from-coffee-500 hover:to-coffee-600 transition-all shadow-lg"><Plus size={18} /> Tambah</button>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-coffee-500" /><input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Cari bahan..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-200 placeholder-coffee-600 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
        <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-sm text-coffee-300 cursor-pointer"><input type="checkbox" checked={lowOnly} onChange={(e) => { setLowOnly(e.target.checked); setPage(1); }} className="rounded border-coffee-600 bg-coffee-800/50 text-red-500" /><AlertTriangle size={14} className="text-red-400" /> Stok Menipis</label>
      </div>
      <div className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 overflow-hidden overflow-x-auto">
        <table className="w-full"><thead><tr className="border-b border-coffee-800/50">
          <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Bahan</th>
          <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Supplier</th>
          <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Stok</th>
          <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Min</th>
          <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Satuan</th>
          <th className="px-5 py-3 text-right text-xs font-semibold text-coffee-400 uppercase">Aksi</th>
        </tr></thead><tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b border-coffee-800/20 hover:bg-coffee-800/20 transition-colors">
              <td className="px-5 py-3 text-sm font-medium text-coffee-100">{item.name}</td>
              <td className="px-5 py-3 text-sm text-coffee-400">{item.supplier?.name || '-'}</td>
              <td className="px-5 py-3"><span className={`text-sm font-bold ${parseFloat(item.current_stock) <= parseFloat(item.min_stock) ? 'text-red-400' : 'text-emerald-400'}`}>{item.current_stock}</span></td>
              <td className="px-5 py-3 text-sm text-coffee-400">{item.min_stock}</td>
              <td className="px-5 py-3 text-sm text-coffee-400">{item.unit}</td>
              <td className="px-5 py-3 text-right">
                <div className="flex items-center justify-end gap-1">
                  <button onClick={() => openAddStock(item)} className="p-2 rounded-lg hover:bg-emerald-500/20 text-coffee-400 hover:text-emerald-400 transition-colors" title="Tambah Stok"><PackagePlus size={16} /></button>
                  <button onClick={() => openEdit(item)} className="p-2 rounded-lg hover:bg-coffee-700/50 text-coffee-400 hover:text-coffee-200 transition-colors"><Pencil size={16} /></button>
                  <button onClick={() => setDeleteItem(item)} className="p-2 rounded-lg hover:bg-red-500/20 text-coffee-400 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
                </div>
              </td>
            </tr>
          ))}
          {items.length === 0 && <tr><td colSpan={6} className="px-5 py-10 text-center text-coffee-500">Tidak ada data</td></tr>}
        </tbody></table>
      </div>
      <Pagination meta={meta} onPageChange={setPage} />

      {/* Create/Edit Form */}
      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title={editItem ? 'Edit Bahan' : 'Tambah Bahan'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div><label className="block text-sm font-medium text-coffee-300 mb-1">Nama</label><input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-coffee-300 mb-1">Satuan</label><select value={form.unit} onChange={(e) => setForm({...form, unit: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50"><option value="gram">gram</option><option value="ml">ml</option><option value="pcs">pcs</option></select></div>
            <div><label className="block text-sm font-medium text-coffee-300 mb-1">Supplier</label><select value={form.supplier_id} onChange={(e) => setForm({...form, supplier_id: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50"><option value="">-</option>{suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
          </div>
          {!editItem && <div><label className="block text-sm font-medium text-coffee-300 mb-1">Stok Awal</label><input type="number" value={form.current_stock} onChange={(e) => setForm({...form, current_stock: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>}
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-coffee-300 mb-1">Min Stok</label><input type="number" value={form.min_stock} onChange={(e) => setForm({...form, min_stock: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
            <div><label className="block text-sm font-medium text-coffee-300 mb-1">Harga/Unit</label><input type="number" value={form.price_per_unit} onChange={(e) => setForm({...form, price_per_unit: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
          </div>
          <div className="flex gap-3 pt-2"><button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 rounded-xl text-sm font-medium text-coffee-300 hover:bg-coffee-800/50">Batal</button><button type="submit" disabled={saving} className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-coffee-600 text-white hover:bg-coffee-500 disabled:opacity-50">{saving ? 'Menyimpan...' : 'Simpan'}</button></div>
        </form>
      </Modal>

      {/* Add Stock Modal */}
      <Modal isOpen={showStock} onClose={() => setShowStock(false)} title={`Tambah Stok: ${stockItem?.name}`} size="sm">
        <form onSubmit={handleAddStock} className="space-y-4">
          <p className="text-sm text-coffee-400">Stok saat ini: <strong className="text-coffee-200">{stockItem?.current_stock} {stockItem?.unit}</strong></p>
          <div><label className="block text-sm font-medium text-coffee-300 mb-1">Jumlah</label><input type="number" value={stockForm.quantity} onChange={(e) => setStockForm({...stockForm, quantity: e.target.value})} required min="0.01" step="0.01" className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
          <div><label className="block text-sm font-medium text-coffee-300 mb-1">Catatan</label><input value={stockForm.note} onChange={(e) => setStockForm({...stockForm, note: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" placeholder="Pembelian dari supplier" /></div>
          <div className="flex gap-3 pt-2"><button type="button" onClick={() => setShowStock(false)} className="flex-1 py-2.5 rounded-xl text-sm font-medium text-coffee-300 hover:bg-coffee-800/50">Batal</button><button type="submit" disabled={saving} className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-50">{saving ? 'Menambahkan...' : 'Tambah Stok'}</button></div>
        </form>
      </Modal>

      <ConfirmModal isOpen={!!deleteItem} onClose={() => setDeleteItem(null)} onConfirm={handleDelete} title="Hapus Bahan" message={`Yakin ingin menghapus "${deleteItem?.name}"?`} />
    </div>
  );
}
