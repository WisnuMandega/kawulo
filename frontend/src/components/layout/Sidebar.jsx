import { NavLink, useLocation } from 'react-router-dom';
import { useUIStore } from '../../stores/uiStore';
import {
  LayoutDashboard, FolderOpen, Package, Truck, Tag,
  Users, BarChart3, ClipboardList, ShoppingCart, Archive,
  ChevronLeft, ChevronRight, History, UtensilsCrossed
} from 'lucide-react';
import clsx from 'clsx';

const ownerNav = [
  { label: 'Dashboard', to: '/owner/dashboard', icon: LayoutDashboard },
  { label: 'Menu', to: '/owner/menus', icon: UtensilsCrossed },
  { label: 'Kategori', to: '/owner/categories', icon: FolderOpen },
  { label: 'Bahan Baku', to: '/owner/ingredients', icon: Package },
  { label: 'Riwayat Stok', to: '/owner/stock-history', icon: History },
  { label: 'Supplier', to: '/owner/suppliers', icon: Truck },
  { label: 'Promo', to: '/owner/promotions', icon: Tag },
  { label: 'Barista', to: '/owner/baristas', icon: Users },
  { label: 'Laporan Harian', to: '/owner/reports/daily', icon: BarChart3 },
  { label: 'Laporan Bulanan', to: '/owner/reports/monthly', icon: ClipboardList },
];

const baristaNav = [
  { label: 'Dashboard', to: '/barista/dashboard', icon: LayoutDashboard },
  { label: 'Kasir (POS)', to: '/barista/pos', icon: ShoppingCart },
  { label: 'Daftar Order', to: '/barista/orders', icon: ClipboardList },
  { label: 'Inventori', to: '/barista/inventory', icon: Archive },
];

export default function Sidebar({ role }) {
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);
  const nav = role === 'owner' ? ownerNav : baristaNav;

  return (
    <aside className={clsx(
      'fixed left-0 top-0 h-full z-40 flex flex-col transition-all duration-300',
      'bg-gradient-to-b from-coffee-900 via-coffee-950 to-black border-r border-coffee-800/50',
      sidebarOpen ? 'w-64' : 'w-20'
    )}>
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-coffee-800/50">
        {sidebarOpen && (
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Logo"
              className="w-8 h-8 object-contain"
            />

            <span className="text-xl font-bold bg-gradient-to-r from-coffee-300 to-coffee-500 bg-clip-text text-transparent">
              Kawulo
            </span>
          </div>
        )}

        {!sidebarOpen && (

        <img
        src="/logo.png"
        alt="Logo"
        className="w-8 h-8 object-contain mx-auto"
        />

        )}
        <button
          onClick={toggleSidebar}
          className="p-1 rounded-lg hover:bg-coffee-800/50 text-coffee-400 transition-colors"
        >
          {sidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
              isActive
                ? 'bg-coffee-700/60 text-coffee-100 shadow-lg shadow-coffee-900/50'
                : 'text-coffee-400 hover:text-coffee-200 hover:bg-coffee-800/40'
            )}
          >
            <item.icon size={20} className="shrink-0" />
            {sidebarOpen && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-coffee-800/50">
        {sidebarOpen && (
          <p className="text-xs text-coffee-600 text-center">
             Kawulo POS v1.0
          </p>
        )}
      </div>
    </aside>
  );
}
