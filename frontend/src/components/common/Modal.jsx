import clsx from 'clsx';

export default function Modal({ isOpen, onClose, title, children, size = 'md' }) {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className={clsx(
        'relative w-full rounded-2xl bg-coffee-900 border border-coffee-700/50 shadow-2xl',
        'transform transition-all duration-300 animate-in fade-in zoom-in-95',
        sizeClasses[size]
      )}>
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-coffee-800/50">
          <h3 className="text-lg font-semibold text-coffee-100">{title}</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-coffee-800 text-coffee-400 hover:text-coffee-200 transition-colors"
          >
            ✕
          </button>
        </div>
        {/* Body */}
        <div className="p-5 max-h-[70vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
