import { useState, useEffect } from 'react';
import api from '../../../api/axios';
import Modal from '../../../components/common/Modal';
import ConfirmModal from '../../../components/common/ConfirmModal';
import Pagination from '../../../components/common/Pagination';
import { formatCurrency, formatDate } from '../../../utils/format';
import { Plus, Pencil, Trash2, Tag } from 'lucide-react';
import toast from 'react-hot-toast';

export default function PromotionList() {
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);
  const [form, setForm] = useState({ name: '', type: 'percentage', value: '', min_order: 0, start_date: '', end_date: '', is_active: true });
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchItems(); }, [page]);

  const fetchItems = async () => { try { const res = await api.get('/owner/promotions', { params: { page } }); setItems(res.data.data); setMeta(res.data); } catch {} };

  const openCreate = () => { setEditItem(null); setForm({ name: '', type: 'percentage', value: '', min_order: 0, start_date: new Date().toISOString().split('T')[0], end_date: '', is_active: true }); setShowForm(true); };
  const openEdit = (item) => { setEditItem(item); setForm({ name: item.name, type: item.type, value: item.value, min_order: item.min_order, start_date: item.start_date, end_date: item.end_date, is_active: item.is_active }); setShowForm(true); };

  const handleSave = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      if (editItem) { await api.put(`/owner/promotions/${editItem.id}`, form); toast.success('Promo diperbarui'); }
      else { await api.post('/owner/promotions', form); toast.success('Promo ditambahkan'); }
      setShowForm(false); fetchItems();
    } catch (err) { toast.error(err.response?.data?.message || 'Gagal'); } finally { setSaving(false); }
  };

  const handleDelete = async () => { try { await api.delete(`/owner/promotions/${deleteItem.id}`); toast.success('Dihapus'); setDeleteItem(null); fetchItems(); } catch { toast.error('Gagal'); } };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold text-coffee-100">🏷️ Promo & Diskon</h1><button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-coffee-600 to-coffee-700 text-white font-medium hover:from-coffee-500 hover:to-coffee-600 shadow-lg"><Plus size={18} /> Tambah</button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((p) => (
          <div key={p.id} className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 p-5 hover:border-coffee-600/50 transition-all">
            <div className="flex justify-between items-start mb-3"><Tag size={20} className="text-amber-400" /><div className="flex gap-1"><button onClick={() => openEdit(p)} className="p-1.5 rounded-lg hover:bg-coffee-700/50 text-coffee-400"><Pencil size={14} /></button><button onClick={() => setDeleteItem(p)} className="p-1.5 rounded-lg hover:bg-red-500/20 text-coffee-400 hover:text-red-400"><Trash2 size={14} /></button></div></div>
            <h3 className="text-base font-semibold text-coffee-100">{p.name}</h3>
            <p className="text-2xl font-bold text-amber-400 mt-1">{p.type === 'percentage' ? `${p.value}%` : formatCurrency(p.value)}</p>
            <p className="text-xs text-coffee-500 mt-2">Min order: {formatCurrency(p.min_order)}</p>
            <p className="text-xs text-coffee-500">{formatDate(p.start_date)} — {formatDate(p.end_date)}</p>
            <span className={`mt-2 inline-block text-xs px-2 py-0.5 rounded-full ${p.is_active ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>{p.is_active ? 'Aktif' : 'Nonaktif'}</span>
          </div>
        ))}
      </div>
      <Pagination meta={meta} onPageChange={setPage} />
      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title={editItem ? 'Edit Promo' : 'Tambah Promo'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div><label className="block text-sm font-medium text-coffee-300 mb-1">Nama</label><input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-coffee-300 mb-1">Tipe</label><select value={form.type} onChange={(e) => setForm({...form, type: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50"><option value="percentage">Persen (%)</option><option value="fixed">Nominal (Rp)</option></select></div>
            <div><label className="block text-sm font-medium text-coffee-300 mb-1">Nilai</label><input type="number" value={form.value} onChange={(e) => setForm({...form, value: e.target.value})} required className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
          </div>
          <div><label className="block text-sm font-medium text-coffee-300 mb-1">Min Order (Rp)</label><input type="number" value={form.min_order} onChange={(e) => setForm({...form, min_order: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-coffee-300 mb-1">Mulai</label><input type="date" value={form.start_date} onChange={(e) => setForm({...form, start_date: e.target.value})} required className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
            <div><label className="block text-sm font-medium text-coffee-300 mb-1">Berakhir</label><input type="date" value={form.end_date} onChange={(e) => setForm({...form, end_date: e.target.value})} required className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
          </div>
          <label className="flex items-center gap-2 text-sm text-coffee-300"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({...form, is_active: e.target.checked})} className="rounded border-coffee-600 bg-coffee-800/50 text-coffee-500" /> Aktif</label>
          <div className="flex gap-3 pt-2"><button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 rounded-xl text-sm font-medium text-coffee-300 hover:bg-coffee-800/50">Batal</button><button type="submit" disabled={saving} className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-coffee-600 text-white hover:bg-coffee-500 disabled:opacity-50">{saving ? 'Menyimpan...' : 'Simpan'}</button></div>
        </form>
      </Modal>
      <ConfirmModal isOpen={!!deleteItem} onClose={() => setDeleteItem(null)} onConfirm={handleDelete} title="Hapus Promo" message={`Yakin ingin menghapus "${deleteItem?.name}"?`} />
    </div>
  );
}
