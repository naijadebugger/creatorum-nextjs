'use client'

import React, { useState } from 'react'
import Header from '../../../components/ui/AppHeader'
import Button from '../../../components/ui/audience/Button'
import Form from '../../../components/ui/audience/Form'
// import { useCart } from '../../../context/audience-view-context/CartContext'
import OrderSuccessView from '../../../components/ui/audience/OrderSuccessView'
import OrderPending from '../../../components/ui/audience/OrderPending'
// import { useCheckout } from '@/features/audience/hooks/useCheckout';
// import { useCheckout } from '@/features/audience/services/';
import { useCartStore } from '../../../store/audience/useCartStore'

function Checkout() {

  // const { cart, cartTotal } = useCart() ;st
  const cart = useCartStore((state) => state.cart)
  const cartTotal = useCartStore((state) => state.cartTotal)
  // const [isOrderSuccessful, setIsOrderSuccessful] = useState(false)
  // const { mutate, isPending, isSuccess } = useCheckout();

  const handleConfirmOrder = () => {
    // mutate(cart)

    // will update this when the backend is ready to confirm this
    // probably attach a useEffect to the response from them
    // setIsOrderSuccessful(true);
  }

  // const openOrderSuccessfulView = (): void => setIsJoinWaitListActive(true);


  const formatPrice = (price?: number) => {
    if (!price) return "Price on Request";
    return `NGN ${price.toLocaleString()}.00`;
  }

  return (
    <>
      <div className='grid place-items-center gap-y-5 min-h-scren h-full'>
      <Header headerTitle='Checkout' />
      {/* <Form isEmailVisible={false} isPickupDestinationVisible={true} submitBtnTitle='Confirm Order'/> */}
      <Form isEmailVisible={false} isPickupDestinationVisible={true} />

      <div className='w-full px-8'>
        <p className='p-4 bg-[#ffff] text-right'>Total: {formatPrice(cartTotal)}</p>
        <p className='p-4 bg-[#ffff] text-right'>Estimated Time of Delivery...</p>
      </div>
    </div>

    <div className='grid place-items-center py-5'>
      <Button btnTitle='Confirm Order' buttonFn={handleConfirmOrder}/> 
    </div>

    {/* {isOrderSuccessful && <OrderSuccessView  /> } */}
    {/* {isSuccess && <OrderSuccessView  /> } */}
    {/* {isPending && <OrderPending /> } */}


    </>
  )
}

export default Checkout