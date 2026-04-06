import { create } from 'zustand';
import { type GadgetsAndThingsProductsAlias } from '../../types/audience-view-types/products.types.js';

// for each individual item in the cart
interface CartItem {
    productDetails: GadgetsAndThingsProductsAlias;
    productTotal: number;
    productAddedToCart: boolean;
    productSize: number | string;
    productColor: string;
    currProduct: any;
    productDiscountAmount?: number | undefined;
    updatedProductPrice: number;
}

interface CartState {
    cart: CartItem[];
    cartTotal: number;
    isAddedToCart: boolean;
}

interface CartAction {
    setIsAddedToCart: (val: boolean) => void;
    addToCart: (params: AddToCartParams) => void; 
    // removeFromCart: (product: any) => void;
    removeFromCart: (product: string) => void;
    clearCart: () => void;
}

// arguments for the addToCart btn
//  this info will be presented on the cart page
interface AddToCartParams {
    newProductDetails: any;
    newProductTotal: number;
    newProductSize: number | string;
    newProductColor: string;
    newCurrProduct: any;
    discountAmount?: number;
    productPrice: number;
}

export const useCartStore = create<CartState & CartAction>((set) => ({
    cart: [],
    cartTotal: 0,
    isAddedToCart: false,

    setIsAddedToCart: (val) => set({ isAddedToCart: val }),

    addToCart: (params) => set((state) => {
        // map the params to match CartItem interface
        const newItem: CartItem = {
            productDetails: params.newProductDetails,
            productTotal: params.newProductTotal,
            productAddedToCart: true,
            productSize: params.newProductSize,
            productColor: params.newProductColor,
            currProduct: params.newCurrProduct,
            productDiscountAmount: params.discountAmount,
            updatedProductPrice: params.productPrice,
        };
        return {
            cart: [...state.cart, newItem],
            isAddedToCart: true,
            cartTotal: state.cartTotal + params.newProductTotal
        };
    }),

    removeFromCart: (slug) => set((state) => ({
        cart: state.cart.filter((item) => item.productDetails.slug !== slug)
    })),

    clearCart: () => set({ cart: [], cartTotal: 0, isAddedToCart: false })
}))