export default function ConfirmModal({ isOpen, onClose, onConfirm, title, message, loading }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-2xl bg-coffee-900 border border-coffee-700/50 shadow-2xl p-6">
        <h3 className="text-lg font-semibold text-coffee-100 mb-2">{title || 'Konfirmasi'}</h3>
        <p className="text-coffee-400 mb-6">{message || 'Apakah Anda yakin?'}</p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-medium text-coffee-300 hover:bg-coffee-800/50 transition-colors"
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="px-4 py-2 rounded-xl text-sm font-medium bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Memproses...' : 'Ya, Hapus'}
          </button>
        </div>
      </div>
    </div>
  );
}
