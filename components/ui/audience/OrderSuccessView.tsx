'use client' // Any file using useForm must have 'use client'; at the top because form state and validation happen in the browser.

import React from 'react'
import Button from './Button';
// import { Link } from 'react-router-dom';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';

interface OrderSuccessViewProps {
  onClose: () => void;
}

const handleGoToMail  = () => {

}

// function OrderSuccessView({ onClose }: OrderSuccessViewProps ) {
function OrderSuccessView( ) {

  // const query = useQuery({
  const { data } = useQuery({
    queryKey: ['orderData'],
    queryFn: getOrderData
  })

  return (
    <div className='absolute top-15 left-0 right-0 bottom-0 lg:w-2/3 lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:h-auto py-10 px-6 lg:px-10 w-full rounded-3xl bg-[#F9FBFA] flex flex-col gap-y-6 z-60 overflow-y-auto min-h-screen space-y-10'>
      <div className='flex gap-x-2'>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M29.3334 14.7734V16C29.3318 18.8753 28.4008 21.6729 26.6792 23.9758C24.9576 26.2787 22.5378 27.9633 19.7806 28.7786C17.0233 29.5938 14.0764 29.4959 11.3794 28.4995C8.68232 27.503 6.37962 25.6615 4.8147 23.2494C3.24977 20.8374 2.50647 17.9841 2.69565 15.1151C2.88483 12.2461 3.99636 9.51512 5.86445 7.32945C7.73255 5.14378 10.2571 3.62053 13.0617 2.98688C15.8662 2.35324 18.8004 2.64314 21.4268 3.81336M29.3334 5.33336L16.0001 18.68L12.0001 14.68" stroke="url(#paint0_linear_796_3516)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <defs>
          <linearGradient id="paint0_linear_796_3516" x1="2.66675" y1="15.9924" x2="29.3334" y2="15.9924" gradientUnits="userSpaceOnUse">
          <stop stop-color="#1F7F5C"/>
          <stop offset="1" stop-color="#38E5A6"/>
          </linearGradient>
          </defs>
        </svg>
        <p className=' font-semibold text-4xl'><span className='text-[#1F7F5C]'>Order</span>  <span className=' text-[#38E5A6]'>Successful</span></p>
      </div>
      

      <div className='space-y-12'>
        <p>Thank you! I really appreciate your support, check your email for more information.</p>
        <div className='flex justify-between'>
          {/* cube icon */}
          <svg width="73" height="81" viewBox="0 0 73 81" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M53.75 30.3588L19.25 10.4638M3.035 21.0055L36.5 40.3638L69.965 21.0055M36.5 78.9655V40.3255M71 55.6588V24.9921C70.9986 23.6477 70.6437 22.3272 69.9709 21.1633C69.2981 19.9993 68.331 19.0327 67.1667 18.3605L40.3333 3.02714C39.1679 2.35425 37.8458 2 36.5 2C35.1542 2 33.8321 2.35425 32.6667 3.02714L5.83333 18.3605C4.66901 19.0327 3.70192 19.9993 3.0291 21.1633C2.35628 22.3272 2.00138 23.6477 2 24.9921V55.6588C2.00138 57.0033 2.35628 58.3237 3.0291 59.4877C3.70192 60.6517 4.66901 61.6182 5.83333 62.2905L32.6667 77.6238C33.8321 78.2967 35.1542 78.6509 36.5 78.6509C37.8458 78.6509 39.1679 78.2967 40.3333 77.6238L67.1667 62.2905C68.331 61.6182 69.2981 60.6517 69.9709 59.4877C70.6437 58.3237 70.9986 57.0033 71 55.6588Z" stroke="#2C2C2C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>

          {/* large back arrow from iconify  */}
          <svg xmlns="http://www.w3.org/2000/svg" width="73" height="73" viewBox="0 0 16 16">
            {/* <rect width="100%" height="100%" fill="#38E5A6"/> */}
          <path fill="#38E5A6" d="M14.85 6.69L7.14 1.55l-.7 1l7.12 4.75H.5v1.28h12.76l-6.83 4.86l.72 1L14.85 9a1.42 1.42 0 0 0 .65-1.15a1.4 1.4 0 0 0-.65-1.16"/></svg>
          

          {/* email icon */}
          <svg width="81" height="66" viewBox="0 0 81 66" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M78.6667 9.66667C78.6667 5.45 75.2167 2 71 2H9.66667C5.45 2 2 5.45 2 9.66667M78.6667 9.66667V55.6667C78.6667 59.8833 75.2167 63.3333 71 63.3333H9.66667C5.45 63.3333 2 59.8833 2 55.6667V9.66667M78.6667 9.66667L40.3333 36.5L2 9.66667" stroke="#2C2C2C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>

      <Button btnTitle='Go to Mail' buttonFn={handleGoToMail} />
      <Link href='/audience' className='underline cursor-pointer text-center'>Find something else you’ll like</Link>
    </div>
  )
}

const getOrderData = async () => {
    const response = await fetch("")
    return await response.json()
  }

export default OrderSuccessView