import { useState, useEffect } from 'react';
import api from '../../../api/axios';
import Modal from '../../../components/common/Modal';
import ConfirmModal from '../../../components/common/ConfirmModal';
import Pagination from '../../../components/common/Pagination';
import { Plus, Pencil, Trash2, Search, Users, ShieldCheck, ShieldOff } from 'lucide-react';
import toast from 'react-hot-toast';

export default function BaristaList() {
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', is_active: true });
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchItems(); }, [page, search]);

  const fetchItems = async () => { try { const res = await api.get('/owner/baristas', { params: { page, search } }); setItems(res.data.data); setMeta(res.data); } catch {} };

  const openCreate = () => { setEditItem(null); setForm({ name: '', email: '', password: '', phone: '', is_active: true }); setShowForm(true); };
  const openEdit = (item) => { setEditItem(item); setForm({ name: item.name, email: item.email, password: '', phone: item.phone || '', is_active: item.is_active }); setShowForm(true); };

  const handleSave = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      const payload = { ...form };
      if (editItem && !payload.password) delete payload.password;
      if (editItem) { await api.put(`/owner/baristas/${editItem.id}`, payload); toast.success('Berhasil diperbarui'); }
      else { await api.post('/owner/baristas', payload); toast.success('Barista ditambahkan'); }
      setShowForm(false); fetchItems();
    } catch (err) { toast.error(err.response?.data?.message || 'Gagal'); } finally { setSaving(false); }
  };

  const handleDelete = async () => { try { await api.delete(`/owner/baristas/${deleteItem.id}`); toast.success('Dihapus'); setDeleteItem(null); fetchItems(); } catch { toast.error('Gagal'); } };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold text-coffee-100">👥 Kelola Barista</h1><button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-coffee-600 to-coffee-700 text-white font-medium hover:from-coffee-500 hover:to-coffee-600 shadow-lg"><Plus size={18} /> Tambah</button></div>
      <div className="relative"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-coffee-500" /><input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Cari barista..." className="w-full sm:w-80 pl-10 pr-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-200 placeholder-coffee-600 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((b) => (
          <div key={b.id} className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 p-5 hover:border-coffee-600/50 transition-all">
            <div className="flex justify-between items-start mb-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-coffee-400 to-coffee-600 flex items-center justify-center text-white font-bold text-lg">{b.name.charAt(0)}</div>
              <div className="flex gap-1"><button onClick={() => openEdit(b)} className="p-1.5 rounded-lg hover:bg-coffee-700/50 text-coffee-400"><Pencil size={14} /></button><button onClick={() => setDeleteItem(b)} className="p-1.5 rounded-lg hover:bg-red-500/20 text-coffee-400 hover:text-red-400"><Trash2 size={14} /></button></div>
            </div>
            <h3 className="text-base font-semibold text-coffee-100">{b.name}</h3>
            <p className="text-sm text-coffee-500">{b.email}</p>
            <p className="text-sm text-coffee-500">{b.phone || '-'}</p>
            <div className="mt-2 flex items-center gap-1">{b.is_active ? <><ShieldCheck size={14} className="text-emerald-400" /><span className="text-xs text-emerald-300">Aktif</span></> : <><ShieldOff size={14} className="text-red-400" /><span className="text-xs text-red-300">Nonaktif</span></>}</div>
          </div>
        ))}
      </div>
      <Pagination meta={meta} onPageChange={setPage} />
      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title={editItem ? 'Edit Barista' : 'Tambah Barista'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div><label className="block text-sm font-medium text-coffee-300 mb-1">Nama</label><input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
          <div><label className="block text-sm font-medium text-coffee-300 mb-1">Email</label><input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} required className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
          <div><label className="block text-sm font-medium text-coffee-300 mb-1">Password {editItem && '(kosongkan jika tidak diubah)'}</label><input type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} {...(!editItem && { required: true })} minLength={8} className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
          <div><label className="block text-sm font-medium text-coffee-300 mb-1">Telepon</label><input value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
          {editItem && <label className="flex items-center gap-2 text-sm text-coffee-300"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({...form, is_active: e.target.checked})} className="rounded border-coffee-600 bg-coffee-800/50 text-coffee-500" /> Aktif</label>}
          <div className="flex gap-3 pt-2"><button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 rounded-xl text-sm font-medium text-coffee-300 hover:bg-coffee-800/50">Batal</button><button type="submit" disabled={saving} className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-coffee-600 text-white hover:bg-coffee-500 disabled:opacity-50">{saving ? 'Menyimpan...' : 'Simpan'}</button></div>
        </form>
      </Modal>
      <ConfirmModal isOpen={!!deleteItem} onClose={() => setDeleteItem(null)} onConfirm={handleDelete} title="Hapus Barista" message={`Yakin ingin menghapus "${deleteItem?.name}"?`} />
    </div>
  );
}
