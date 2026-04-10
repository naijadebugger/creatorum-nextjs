'use client'

import React from 'react'
import Header from '../../../components/ui/AppHeader';
// import { Link } from 'react-router-dom';
import  Link  from 'next/link';
import { useCartStore } from '../../../store/audience/useCartStore';

const cardBtnStyling = 'px-30 place-self-center  bg-gradient-to-r from-[#2d8a64] to-[#4ade80] text-white font-semibold py-1.5 px-10 rounded-full shadow-lg shadow-emerald-200/50 hover:opacity-90 transition-opacity text-nowrap';

const handleCheckout = (): void => {

}

function Cart() {
    // const { cart, addToCart, removeFromCart } = useCart();
    const cart = useCartStore((state) => state.cart);
    console.log("cart", cart);
    
  return (
    <div className='p-4 gap-y-1 grid items-center'>
      <div className=''>
        {!cart.length && (
            <div className='bg-gray-100 p-20 rounded-3xl '>
                <p>Your Cart is Empty</p>
            </div>
        )}
      </div>

        {cart?.map(item => 
            <div className='flex gap-x-3  py-3 m-3'>
                <img 
                    src={item.currProduct.images[0]} 
                    alt={item.currProduct.title} 
                    className='w-40 h-30'
                />
                <div>
                    <p>{item.productDetails.displayName === "" ? "Data not provided" : item.productDetails.displayName}</p>
                    <p>Qtn: {item.productTotal}</p>
                    <p className='font-bold'>NGN {item.productDetails.price}</p>
                </div>
            </div>
        )}


    
        {cart.length > 0 && (
            <div className='grid'>
                {/* <Link to={'/audience/gadgets-and-things/products/check-out'} className={cardBtnStyling}>Checkout</Link> */}
                <Link href={'/audience/gadgets-and-things/products/check-out'} className={cardBtnStyling}>Checkout</Link>
            </div>
        )}

   

        {/* <button className={cardBtnStyling}>Checkout</button> */}

    </div>
  )
}

export default Cart