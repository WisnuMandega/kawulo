import { useState, useEffect } from 'react';
import api from '../../../api/axios';
import { formatCurrency } from '../../../utils/format';
import Modal from '../../../components/common/Modal';
import ConfirmModal from '../../../components/common/ConfirmModal';
import Pagination from '../../../components/common/Pagination';
import { TableSkeleton } from '../../../components/common/Skeleton';
import { Plus, Pencil, Trash2, Search, Coffee } from 'lucide-react';
import toast from 'react-hot-toast';

export default function MenuList() {
  const [menus, setMenus] = useState([]);
  const [meta, setMeta] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);
  const [form, setForm] = useState({ name: '', category_id: '', price: '', description: '', is_available: true, is_featured: false });
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchMenus(); }, [page, search, catFilter]);
  useEffect(() => { fetchCategories(); }, []);

  const fetchMenus = async () => {
    setLoading(true);
    try {
      const res = await api.get('/owner/menus', { params: { page, search, category_id: catFilter || undefined } });
      setMenus(res.data.data);
      setMeta(res.data);
    } catch { toast.error('Gagal memuat menu'); }
    finally { setLoading(false); }
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get('/owner/categories/all');
      setCategories(res.data);
    } catch {}
  };

  const openCreate = () => {
    setEditItem(null);
    setForm({ name: '', category_id: categories[0]?.id || '', price: '', description: '', is_available: true, is_featured: false });
    setShowForm(true);
  };

  const openEdit = (menu) => {
    setEditItem(menu);
    setForm({ name: menu.name, category_id: menu.category_id, price: menu.price, description: menu.description || '', is_available: menu.is_available, is_featured: menu.is_featured });
    setShowForm(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editItem) {
        await api.put(`/owner/menus/${editItem.id}`, form);
        toast.success('Menu berhasil diperbarui');
      } else {
        await api.post('/owner/menus', form);
        toast.success('Menu berhasil ditambahkan');
      }
      setShowForm(false);
      fetchMenus();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan');
    } finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/owner/menus/${deleteItem.id}`);
      toast.success('Menu berhasil dihapus');
      setDeleteItem(null);
      fetchMenus();
    } catch { toast.error('Gagal menghapus'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-coffee-100">📝 Manajemen Menu</h1>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-coffee-600 to-coffee-700 text-white font-medium hover:from-coffee-500 hover:to-coffee-600 transition-all shadow-lg">
          <Plus size={18} /> Tambah Menu
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-coffee-500" />
          <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Cari menu..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-200 placeholder-coffee-600 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" />
        </div>
        <select value={catFilter} onChange={(e) => { setCatFilter(e.target.value); setPage(1); }} className="px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-200 focus:outline-none focus:ring-2 focus:ring-coffee-500/50">
          <option value="">Semua Kategori</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 overflow-hidden">
        {loading ? <div className="p-5"><TableSkeleton rows={5} cols={5} /></div> : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-coffee-800/50">
                <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Menu</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Kategori</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Harga</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-coffee-400 uppercase">Status</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-coffee-400 uppercase">Aksi</th>
              </tr></thead>
              <tbody>
                {menus.map((m) => (
                  <tr key={m.id} className="border-b border-coffee-800/20 hover:bg-coffee-800/20 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-coffee-700/30 flex items-center justify-center">
                          <Coffee size={18} className="text-coffee-400" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-coffee-100">{m.name}</p>
                          <p className="text-xs text-coffee-500 truncate max-w-[200px]">{m.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3"><span className="text-xs px-2.5 py-1 rounded-full bg-coffee-700/30 text-coffee-300">{m.category?.name}</span></td>
                    <td className="px-5 py-3 text-sm text-coffee-200 font-medium">{formatCurrency(m.price)}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${m.is_available ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>
                        {m.is_available ? 'Tersedia' : 'Habis'}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => openEdit(m)} className="p-2 rounded-lg hover:bg-coffee-700/50 text-coffee-400 hover:text-coffee-200 transition-colors"><Pencil size={16} /></button>
                        <button onClick={() => setDeleteItem(m)} className="p-2 rounded-lg hover:bg-red-500/20 text-coffee-400 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {menus.length === 0 && <tr><td colSpan={5} className="px-5 py-10 text-center text-coffee-500">Tidak ada menu ditemukan</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Pagination meta={meta} onPageChange={setPage} />

      {/* Form Modal */}
      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title={editItem ? 'Edit Menu' : 'Tambah Menu'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-coffee-300 mb-1">Nama Menu</label>
            <input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" />
          </div>
          <div>
            <label className="block text-sm font-medium text-coffee-300 mb-1">Kategori</label>
            <select value={form.category_id} onChange={(e) => setForm({...form, category_id: e.target.value})} required className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50">
              <option value="">Pilih Kategori</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-coffee-300 mb-1">Harga (Rp)</label>
            <input type="number" value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} required min="0" className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" />
          </div>
          <div>
            <label className="block text-sm font-medium text-coffee-300 mb-1">Deskripsi</label>
            <textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} rows={3} className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" />
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-coffee-300">
              <input type="checkbox" checked={form.is_available} onChange={(e) => setForm({...form, is_available: e.target.checked})} className="rounded border-coffee-600 bg-coffee-800/50 text-coffee-500" />
              Tersedia
            </label>
            <label className="flex items-center gap-2 text-sm text-coffee-300">
              <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({...form, is_featured: e.target.checked})} className="rounded border-coffee-600 bg-coffee-800/50 text-coffee-500" />
              Featured
            </label>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 rounded-xl text-sm font-medium text-coffee-300 hover:bg-coffee-800/50 transition-colors">Batal</button>
            <button type="submit" disabled={saving} className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-coffee-600 text-white hover:bg-coffee-500 disabled:opacity-50 transition-colors">{saving ? 'Menyimpan...' : 'Simpan'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmModal isOpen={!!deleteItem} onClose={() => setDeleteItem(null)} onConfirm={handleDelete} title="Hapus Menu" message={`Yakin ingin menghapus menu "${deleteItem?.name}"?`} />
    </div>
  );
}
