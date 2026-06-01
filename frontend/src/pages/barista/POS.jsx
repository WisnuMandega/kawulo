import { useState, useEffect, useRef } from 'react';
import api from '../../api/axios';
import { useCartStore } from '../../stores/cartStore';
import { formatCurrency } from '../../utils/format';
import Modal from '../../components/common/Modal';
import { Search, Plus, Minus, Trash2, ShoppingCart, X, Receipt, Coffee } from 'lucide-react';
import toast from 'react-hot-toast';

export default function POS() {
  const [menus, setMenus] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [promotions, setPromotion] = useState([]);
  const [showPayment, setShowPayment] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [lastTransaction, setLastTransaction] = useState(null);
  const [processing, setProcessing] = useState(false);
  const receiptRef = useRef();

  const { items, addItem, removeItem, updateQuantity, updateNotes, getSubtotal, getItemCount, clearCart, promotionId, setPromotion: setCartPromo } = useCartStore();

  useEffect(() => { fetchMenus(); fetchPromotions(); }, []);

  const fetchMenus = async () => {
    try { const res = await api.get('/barista/menus', { params: { per_page: 100 } }); setMenus(res.data.data); const cats = [...new Set(res.data.data.map(m => m.category?.name).filter(Boolean))]; setCategories(cats); } catch {}
  };

  const fetchPromotions = async () => { try { const res = await api.get('/barista/promotions'); setPromotion(res.data); } catch {} };

  const filtered = menus.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'all' || m.category?.name === activeCategory;
    return matchSearch && matchCat && m.is_available;
  });

  const subtotal = getSubtotal();
  const selectedPromo = promotions.find(p => p.id === promotionId);
  const discount = selectedPromo ? (selectedPromo.type === 'percentage' ? subtotal * selectedPromo.value / 100 : Math.min(selectedPromo.value, subtotal)) : 0;
  const total = subtotal - discount;
  const change = paymentAmount ? parseFloat(paymentAmount) - total : 0;

  const handleCheckout = async () => {
    if (parseFloat(paymentAmount) < total) { toast.error('Pembayaran kurang!'); return; }
    setProcessing(true);
    try {
      const res = await api.post('/barista/transactions', {
        items: items.map(i => ({ menu_id: i.menu_id, quantity: i.quantity, custom_notes: i.custom_notes })),
        payment_amount: parseFloat(paymentAmount),
        promotion_id: promotionId || null,
      });
      setLastTransaction(res.data.transaction);
      toast.success('Transaksi berhasil!');
      clearCart();
      setShowPayment(false);
      setShowReceipt(true);
      setPaymentAmount('');
    } catch (err) { toast.error(err.response?.data?.message || 'Gagal membuat transaksi'); }
    finally { setProcessing(false); }
  };

  const handlePrint = () => { window.print(); };

  return (
    <div className="flex h-[calc(100vh-7rem)] gap-4">
      {/* Left: Menu Grid */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-coffee-500" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari menu..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-200 placeholder-coffee-600 focus:outline-none focus:ring-2 focus:ring-coffee-500/50" /></div>
        </div>
        {/* Categories */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          <button onClick={() => setActiveCategory('all')} className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeCategory === 'all' ? 'bg-coffee-600 text-white' : 'bg-coffee-800/50 text-coffee-400 hover:text-coffee-200'}`}>Semua</button>
          {categories.map(c => <button key={c} onClick={() => setActiveCategory(c)} className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeCategory === c ? 'bg-coffee-600 text-white' : 'bg-coffee-800/50 text-coffee-400 hover:text-coffee-200'}`}>{c}</button>)}
        </div>
        {/* Menu Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 overflow-y-auto flex-1 pr-2">
          {filtered.map((menu) => {
            const inCart = items.find(i => i.menu_id === menu.id);
            return (
              <button key={menu.id} onClick={() => addItem(menu)} className="rounded-2xl bg-coffee-900/50 border border-coffee-800/30 p-4 text-left hover:border-coffee-500/50 hover:shadow-lg hover:scale-[1.02] transition-all group relative">
                <div className="w-full aspect-square rounded-xl bg-gradient-to-br from-coffee-700/30 to-coffee-800/50 flex items-center justify-center mb-3"><Coffee size={28} className="text-coffee-500 group-hover:text-coffee-400 transition-colors" /></div>
                <h4 className="text-sm font-semibold text-coffee-100 truncate">{menu.name}</h4>
                <p className="text-xs text-coffee-500 truncate">{menu.category?.name}</p>
                <p className="text-sm font-bold text-coffee-300 mt-1">{formatCurrency(menu.price)}</p>
                {inCart && <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-coffee-500 text-white text-xs flex items-center justify-center font-bold">{inCart.quantity}</div>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Cart */}
      <div className="w-80 lg:w-96 flex flex-col rounded-2xl bg-coffee-900/70 border border-coffee-800/30 p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-coffee-100 flex items-center gap-2"><ShoppingCart size={20} /> Pesanan</h3>
          {items.length > 0 && <button onClick={clearCart} className="text-xs text-red-400 hover:text-red-300 transition-colors">Hapus Semua</button>}
        </div>
        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto space-y-3 mb-4">
          {items.length === 0 ? (
            <div className="text-center py-10"><ShoppingCart size={40} className="mx-auto text-coffee-700 mb-3" /><p className="text-sm text-coffee-500">Keranjang kosong</p><p className="text-xs text-coffee-600">Pilih menu untuk menambahkan</p></div>
          ) : items.map((item) => (
            <div key={item.menu_id} className="p-3 rounded-xl bg-coffee-800/40 border border-coffee-700/20">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0"><p className="text-sm font-medium text-coffee-200 truncate">{item.menu.name}</p><p className="text-xs text-coffee-500">{formatCurrency(item.menu.price)} each</p></div>
                <button onClick={() => removeItem(item.menu_id)} className="p-1 text-coffee-500 hover:text-red-400"><X size={14} /></button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(item.menu_id, item.quantity - 1)} className="w-7 h-7 rounded-lg bg-coffee-700/50 flex items-center justify-center text-coffee-300 hover:bg-coffee-600/50"><Minus size={14} /></button>
                  <span className="text-sm font-bold text-coffee-200 w-6 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.menu_id, item.quantity + 1)} className="w-7 h-7 rounded-lg bg-coffee-700/50 flex items-center justify-center text-coffee-300 hover:bg-coffee-600/50"><Plus size={14} /></button>
                </div>
                <p className="text-sm font-semibold text-coffee-200">{formatCurrency(item.menu.price * item.quantity)}</p>
              </div>
              <input placeholder="Catatan..." value={item.custom_notes} onChange={(e) => updateNotes(item.menu_id, e.target.value)} className="w-full mt-2 px-2 py-1 text-xs rounded-lg bg-coffee-700/30 border-none text-coffee-300 placeholder-coffee-600 focus:outline-none focus:ring-1 focus:ring-coffee-500/50" />
            </div>
          ))}
        </div>
        {/* Promo */}
        {items.length > 0 && promotions.length > 0 && (
          <select value={promotionId || ''} onChange={(e) => setCartPromo(e.target.value ? Number(e.target.value) : null)} className="mb-3 w-full px-3 py-2 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-sm text-coffee-200 focus:outline-none focus:ring-2 focus:ring-coffee-500/50">
            <option value="">Tanpa Promo</option>
            {promotions.map(p => <option key={p.id} value={p.id}>{p.name} ({p.type === 'percentage' ? `${p.value}%` : formatCurrency(p.value)})</option>)}
          </select>
        )}
        {/* Totals */}
        <div className="border-t border-coffee-800/50 pt-3 space-y-2">
          <div className="flex justify-between text-sm"><span className="text-coffee-400">Subtotal ({getItemCount()} item)</span><span className="text-coffee-200">{formatCurrency(subtotal)}</span></div>
          {discount > 0 && <div className="flex justify-between text-sm"><span className="text-emerald-400">Diskon</span><span className="text-emerald-400">-{formatCurrency(discount)}</span></div>}
          <div className="flex justify-between text-lg font-bold"><span className="text-coffee-200">Total</span><span className="text-coffee-100">{formatCurrency(total)}</span></div>
        </div>
        <button onClick={() => setShowPayment(true)} disabled={items.length === 0} className="mt-4 w-full py-3 rounded-xl bg-gradient-to-r from-coffee-600 to-coffee-700 text-white font-semibold hover:from-coffee-500 hover:to-coffee-600 disabled:opacity-30 transition-all shadow-lg flex items-center justify-center gap-2"><Receipt size={18} /> Bayar</button>
      </div>

      {/* Payment Modal */}
      <Modal isOpen={showPayment} onClose={() => setShowPayment(false)} title="💰 Pembayaran" size="sm">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-coffee-800/50 space-y-2">
            <div className="flex justify-between text-sm"><span className="text-coffee-400">Subtotal</span><span className="text-coffee-200">{formatCurrency(subtotal)}</span></div>
            {discount > 0 && <div className="flex justify-between text-sm"><span className="text-emerald-400">Diskon</span><span className="text-emerald-400">-{formatCurrency(discount)}</span></div>}
            <div className="flex justify-between text-xl font-bold pt-2 border-t border-coffee-700/30"><span className="text-coffee-200">Total</span><span className="text-coffee-100">{formatCurrency(total)}</span></div>
          </div>
          <div>
            <label className="block text-sm font-medium text-coffee-300 mb-1">Jumlah Bayar (Rp)</label>
            <input type="number" value={paymentAmount} onChange={(e) => setPaymentAmount(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-coffee-800/50 border border-coffee-700/50 text-coffee-100 text-lg font-bold focus:outline-none focus:ring-2 focus:ring-coffee-500/50" placeholder="0" autoFocus />
          </div>
          {/* Quick amounts */}
          <div className="grid grid-cols-3 gap-2">
            {[total, Math.ceil(total / 10000) * 10000, Math.ceil(total / 50000) * 50000, 50000, 100000, 200000].map((a, i) => (
              <button key={i} onClick={() => setPaymentAmount(String(a))} className="py-2 rounded-lg bg-coffee-800/50 text-sm text-coffee-300 hover:bg-coffee-700/50 transition-colors">{formatCurrency(a)}</button>
            ))}
          </div>
          {parseFloat(paymentAmount) >= total && <div className="p-3 rounded-xl bg-emerald-900/30 border border-emerald-700/30"><p className="text-sm text-emerald-300">Kembalian: <strong className="text-lg">{formatCurrency(change)}</strong></p></div>}
          <button onClick={handleCheckout} disabled={processing || !paymentAmount || parseFloat(paymentAmount) < total} className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold hover:from-emerald-500 hover:to-emerald-600 disabled:opacity-50 transition-all">{processing ? 'Memproses...' : 'Konfirmasi Pembayaran'}</button>
        </div>
      </Modal>

      {/* Receipt Modal */}
      <Modal isOpen={showReceipt} onClose={() => setShowReceipt(false)} title="🧾 Struk" size="sm">
        {lastTransaction && (
          <div ref={receiptRef} className="space-y-3">
            <div className="text-center border-b border-dashed border-coffee-700 pb-3">
  
              <img
                src="/logo.png"
                alt="Logo"
                className="w-12 h-12 object-contain mx-auto mb-2"
              />

              <h2 className="text-xl font-bold text-coffee-200">
                Kawulo
              </h2>

              <p className="text-xs text-coffee-500">
                Coffee Shop POS System
              </p>

              <p className="text-sm text-coffee-400 font-mono mt-1">
                {lastTransaction.transaction_code}
              </p>

            </div>
            <div className="space-y-1">
              {lastTransaction.details?.map((d, i) => (
                <div key={i} className="flex justify-between text-sm"><span className="text-coffee-300">{d.quantity}x {d.menu?.name}</span><span className="text-coffee-200">{formatCurrency(d.subtotal)}</span></div>
              ))}
            </div>
            <div className="border-t border-dashed border-coffee-700 pt-2 space-y-1">
              <div className="flex justify-between text-sm"><span className="text-coffee-400">Subtotal</span><span className="text-coffee-200">{formatCurrency(lastTransaction.subtotal)}</span></div>
              {parseFloat(lastTransaction.discount_amount) > 0 && <div className="flex justify-between text-sm"><span className="text-emerald-400">Diskon</span><span className="text-emerald-400">-{formatCurrency(lastTransaction.discount_amount)}</span></div>}
              <div className="flex justify-between text-lg font-bold"><span className="text-coffee-200">Total</span><span className="text-coffee-100">{formatCurrency(lastTransaction.total_amount)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-coffee-400">Bayar</span><span className="text-coffee-200">{formatCurrency(lastTransaction.payment_amount)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-coffee-400">Kembalian</span><span className="text-emerald-300">{formatCurrency(lastTransaction.change_amount)}</span></div>
            </div>
            <p className="text-xs text-coffee-600 text-center pt-2">Terima kasih! </p>
            <button onClick={handlePrint} className="w-full mt-3 py-2.5 rounded-xl bg-coffee-700 text-white font-medium hover:bg-coffee-600 transition-colors no-print">🖨️ Cetak Struk</button>
          </div>
        )}
      </Modal>
    </div>
  );
}
