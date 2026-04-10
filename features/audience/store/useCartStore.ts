import { create } from 'zustand';
import { GadgetsAndThingsDigitalAlias } from '@/types/audience-types';

interface CartState {
  items: GadgetsAndThingsDigitalAlias[];
  addToCart: (product: GadgetsAndThingsDigitalAlias) => void;
  removeFromCart: (slug: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],

  addToCart: (product) => set((state) => ({ 
    items: [...state.items, product] 
  })),

  removeFromCart: (slug) => set((state) => ({ 
    items: state.items.filter(i => i.slug !== slug) 
  })),

  clearCart: () => set({ items: [] }),
}));

// Isolation: The UI doesn't care where the data comes from anymore. It just asks the ProductService.
// Professionalism: Using TanStack Query for loading states and Zustand for the cart is exactly what a Senior Frontend Engineer does.
// Readiness: When the backend team says "We're ready!", I only have to change the code inside productService.ts. The rest of the app stays exactly the same.