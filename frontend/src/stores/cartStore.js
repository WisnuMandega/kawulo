import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  items: [],
  promotionId: null,

  addItem: (menu) => {
    const items = get().items;
    const existing = items.find((i) => i.menu_id === menu.id);
    
    if (existing) {
      set({
        items: items.map((i) =>
          i.menu_id === menu.id ? { ...i, quantity: i.quantity + 1 } : i
        ),
      });
    } else {
      set({
        items: [...items, { menu_id: menu.id, menu, quantity: 1, custom_notes: '' }],
      });
    }
  },

  removeItem: (menuId) => {
    set({ items: get().items.filter((i) => i.menu_id !== menuId) });
  },

  updateQuantity: (menuId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(menuId);
      return;
    }
    set({
      items: get().items.map((i) =>
        i.menu_id === menuId ? { ...i, quantity } : i
      ),
    });
  },

  updateNotes: (menuId, notes) => {
    set({
      items: get().items.map((i) =>
        i.menu_id === menuId ? { ...i, custom_notes: notes } : i
      ),
    });
  },

  setPromotion: (id) => set({ promotionId: id }),

  getSubtotal: () =>
    get().items.reduce((sum, i) => sum + i.menu.price * i.quantity, 0),

  getItemCount: () =>
    get().items.reduce((sum, i) => sum + i.quantity, 0),

  clearCart: () => set({ items: [], promotionId: null }),
}));
