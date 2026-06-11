import { create } from 'zustand'

const useCartStore = create((set, get) => ({
  // ── State ─────────────────────────────────────────────────────────────────
  /** Each item: { id, name, price, quantity, image, ...rest } */
  items: [],

  /** Drawer visibility */
  isOpen: false,

  // ── Derived (computed live via get()) ────────────────────────────────────

  /** Sum of all item quantities. */
  get totalItems() {
    return get().items.reduce((sum, item) => sum + item.quantity, 0)
  },

  /** Sum of price × quantity for every item. */
  get totalPrice() {
    return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  },

  // ── Drawer actions ───────────────────────────────────────────────────────
  openCart:   () => set({ isOpen: true }),
  closeCart:  () => set({ isOpen: false }),
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

  // ── Cart actions ─────────────────────────────────────────────────────────

  /**
   * Add a product to the cart.
   * If the item already exists, increase its quantity by 1 instead of duplicating.
   */
  addToCart(product) {
    set((state) => {
      const existing = state.items.find((item) => item.id === product.id)
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        }
      }
      return {
        items: [...state.items, { ...product, quantity: 1 }],
      }
    })
  },

  /** Remove an item from the cart entirely, regardless of quantity. */
  removeFromCart(id) {
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    }))
  },

  /** Increment an item's quantity by 1. */
  increaseQuantity(id) {
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      ),
    }))
  },

  /**
   * Decrement an item's quantity by 1.
   * Automatically removes the item when quantity reaches 0.
   */
  decreaseQuantity(id) {
    set((state) => ({
      items: state.items
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0),
    }))
  },

  /** Remove all items from the cart at once. */
  clearCart() {
    set({ items: [] })
  },
}))

export default useCartStore
