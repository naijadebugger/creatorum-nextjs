import React from 'react'
// import { Link } from 'react-router-dom';
import Link from 'next/link';
// import { type GadgetsAndThingsProductsAlias } from 'types/audience-view-types/products.types';
import { type GadgetsAndThingsProductsAlias } from '@/types/audience-types/products.types';
import Image from 'next/image';

// interface ProductsCardProps {
//   slug: string;
//   title: string;
//   subtitle?: string;
//   image: string;
//   price?: number;
// }

// function ProductsCard({ slug, title, subtitle, image, price }: ProductsCardProps) {
function ProductsCard({ slug, title, images, price }: GadgetsAndThingsProductsAlias) {


  const formatPrice = (price?: number) => {
    if (price === undefined) return "Price on Request";
    return `NGN ${price.toLocaleString()}.00`;
  }

  const cardBtnStyling = 'bg-gradient-to-r from-[#2d8a64] to-[#4ade80] text-white font-semibold py-1.5 px-10 rounded-full shadow-lg shadow-emerald-200/50 hover:opacity-90 transition-opacity text-nowrap';

  return (
    <Link href={`/audience/products/${slug}`} className="block h-full">
    <div className="bg-white flex flex-col justify-center p-2 rounded-lg border  border-gray-200 shadow-sm">
      <div className='bg-gray-100 h-24 rounded-md mb-2 flex items-center justify-center'>
        {/* <img src={images[0]} alt={title} className='w-full h-full object-cover' />  */}
        <Image
          src={Array.isArray(images) ? images[0].trim() : images} 
          alt={title} 
          className="w-full h-full object-cover" 
          width={100}
          height={100}
      />
      </div>
      <p className='font-medium text-sm truncate'>{title}</p>
      {/* {subtitle && <p className='text-xs text-gray-500 truncate'>{subtitle}</p>} */}

      {slug !== "free-guide" && <p className='text-xs text-gray-600 mt-1'>{formatPrice(price)}</p>}
      </div>
    </Link>
  )
}

export default ProductsCard