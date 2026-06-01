import { useState, useEffect } from 'react';
import api from '../../../api/axios';
import Modal from '../../../components/common/Modal';
import ConfirmModal from '../../../components/common/ConfirmModal';
import { Plus, Pencil, Trash2, FolderOpen } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);
  const [form, setForm] = useState({ name: '', icon: '', is_active: true });
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchCategories(); }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try { const res = await api.get('/owner/categories'); setCategories(res.data.data); } catch { toast.error('Gagal memuat kategori'); } finally { setLoading(false); }
  };

  const openCreate = () => { setEditItem(null); setForm({ name: '', icon: '', is_active: true }); setShowForm(true); };
  const openEdit = (cat) => { setEditItem(cat); setForm({ name: cat.name, icon: cat.icon || '', is_active: cat.is_active }); setShowForm(true); };

  const handleSave = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      if (editItem) { await api.put(`/owner/categories/${editItem.id}`, form); toast.success('Kategori diperbarui'); }
      else { await api.post('/owner/categories', form); toast.success('Kategori ditambahkan'); }
      setShowForm(false); fetchCategories();
    } catch (err) { toast.error(err.response?.data?.message || 'Gagal menyimpan'); } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try { await api.delete(`/owner/categories/${deleteItem.id}`); toast.success('Kategori dihapus'); setDeleteItem(null); fetchCategories(); } catch { toast.error('Gagal menghapus'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-coffee-100">📂 Kategori Menu</h1>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-coffee-600 to-coffee-700 text-white font-medium hover:from-coffee-500 hover:to-coffee-600 transition-all shadow-lg"><Plus size={18} /> Tambah</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 p-5 hover:border-coffee-600/50 transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="w-12 h-12 rounded-xl bg-coffee-700/30 flex items-center justify-center"><FolderOpen size={22} className="text-coffee-400" /></div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(cat)} className="p-1.5 rounded-lg hover:bg-coffee-700/50 text-coffee-400"><Pencil size={14} /></button>
                <button onClick={() => setDeleteItem(cat)} className="p-1.5 rounded-lg hover:bg-red-500/20 text-coffee-400 hover:text-red-400"><Trash2 size={14} /></button>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-coffee-100">{cat.name}</h3>
            <p className="text-sm text-coffee-500">{cat.menus_count || 0} menu</p>
            <span className={`mt-2 inline-block text-xs px-2 py-0.5 rounded-full ${cat.is_active ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>{cat.is_active ? 'Aktif' : 'Nonaktif'}</span>
          </div>
        ))}
      </div>
      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title={editItem ? 'Edit Kategori' : 'Tambah Kategori'} size="sm">
        <form onSubmit={handleSave} className="space-y-4">
          <div><label className="block text-sm font-medium text-coffee-300 mb-1">Nama</label><input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
          <div><label className="block text-sm font-medium text-coffee-300 mb-1">Icon (Lucide name)</label><input value={form.icon} onChange={(e) => setForm({...form, icon: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" placeholder="Coffee, Filter, etc" /></div>
          <label className="flex items-center gap-2 text-sm text-coffee-300"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({...form, is_active: e.target.checked})} className="rounded border-coffee-600 bg-coffee-800/50 text-coffee-500" /> Aktif</label>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 rounded-xl text-sm font-medium text-coffee-300 hover:bg-coffee-800/50">Batal</button>
            <button type="submit" disabled={saving} className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-coffee-600 text-white hover:bg-coffee-500 disabled:opacity-50">{saving ? 'Menyimpan...' : 'Simpan'}</button>
          </div>
        </form>
      </Modal>
      <ConfirmModal isOpen={!!deleteItem} onClose={() => setDeleteItem(null)} onConfirm={handleDelete} title="Hapus Kategori" message={`Yakin ingin menghapus "${deleteItem?.name}"?`} />
    </div>
  );
}
