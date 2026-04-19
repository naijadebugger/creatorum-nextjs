import React from 'react'
// import { Link } from 'react-router-dom'
import Link from 'next/link';
// import { type GadgetsAndThingsDigitalAlias } from '../../../../types/audience-types/index';
import { GadgetsAndThingsDigitalAlias } from "@/types/audience-types/index"
import Image from 'next/image';

// interface DigitalCardProps {
//   slug: string;
//   title: string;
//   subtitle?: string;
//   image: string;
//   price?: number;
//   btnText: string;
//   action: string;
// }

// function DigitalCard({ slug, title, subtitle, image, price, btnText, action }: DigitalCardProps) {
function DigitalCard({ slug, title, subtitle, image, price, btnText, action }: GadgetsAndThingsDigitalAlias) {
  // checkout page, estimated arrival time , confirmation if the payment has gone through
  
  const formatPrice = (price?: number) => {
    if (price === undefined) return "Price on Request";
    return `NGN ${price.toLocaleString()}.00`;
  }

  // const cardBtnStyling = 'bg-green-300 px-6 py-1 rounded-xl';
  const cardBtnStyling = 'bg-gradient-to-r from-[#2d8a64] to-[#4ade80] text-white font-semibold py-1.5 px-10 rounded-full shadow-lg shadow-emerald-200/50 hover:opacity-90 transition-opacity text-nowrap';

  const renderCardContent = () => {
    switch (slug) {
      // case "mentorship-session":
      //   return (
      //     // <div className="bg-red-300 p-4 flex flex-row-reverse">
      //     <div className="flex gap-x-2 shadow-sm rounded-3xl p-2"> 
      //       {image && <img src={image} alt={title} className='w-ful w-60 h-full object-cover my-2' />}
      //    <div className='fle w-fit'>
      //       <p className='font-bold'>{title}</p>
      //       {subtitle && <p className='text-sm'>{subtitle}</p>}
      //       <p className='text-sm'>{formatPrice(price)}</p>
      //       <button className={cardBtnStyling}>{btnText}</button>
      //    </div> 
      //     </div>
      //   );

      case "mentorship-session":
  return (
    <div className="flex items-center gap-x-4 shadow-sm rounded-3xl p-3 overflow-hidden"> 
      {/* use w-1/3 or a smaller fixed width like w-32 so it doesn't hog the screen */}
      {image && (
        // <img 
        <Image 
        src={image.trim()} 
          alt={title} 
            className='w-32 h-32 object-cover rounded-2xl flex-shrink-0' 
            width={32}
            height={32}
          
        />
        
      )}
      
      {/* flex-1 to let the text fill the remaining space comfortably */}
      <div className='flex-1 flex flex-col gap-y-1'>
        <p className='font-medium leading-tight'>{title}</p>
        {subtitle && <p className='text-xs opacity-90'>{subtitle}</p>}
        <p className='text-sm font-semibold'>{formatPrice(price)}</p>
        
        <button className={`${cardBtnStyling}`}>
          {btnText}
        </button>
      </div> 
    </div>
  );
        
      case "my-new-template":
        return (
          <div className="flex gap-x-3 shadow-sm rounded-3xl">
            {image && <img src={image} alt={title} className='w-full h-full object-cover mt-2 rounded' />}
            <div className=' flex flex-col justify-between py-1.5 px-3'>
              <p className='font-bold text-lg'>{title}</p>
              {subtitle && <p className='text-sm'>{subtitle}</p>}
              <p className='font-semibold'>{formatPrice(price)}</p>
              <button className={cardBtnStyling}>{btnText}</button>
            </div>
          </div>
        );

      // default product card styling
      default: 
        return (
          <div className="bg-white flex flex-col justify-center p-2 rounded-lg border  border-gray-200 shadow-sm">
            <div className='bg-gray-100 h-24 rounded-md mb-2 flex items-center justify-center'>
              <img src={image} alt={title} className='w-full h-full object-cover' /> 
            </div>
            <p className='font-medium text-sm truncate'>{title}</p>
            {subtitle && <p className='text-xs text-gray-500 truncate'>{subtitle}</p>}

            {slug !== "free-guide" && <p className='text-xs text-gray-600 mt-1'>{formatPrice(price)}</p>}
            {slug === "get-tickets" && <p className='text-red-300'>Offer ends in 3 days.</p>}
            <button className={cardBtnStyling}>{btnText}</button>
          </div>
        );
    }
  };

  return (
    // <Link to={`/gadgets-and-things/${slug}`} className="block h-full">
    <Link href={`/audience/digital/${slug}`} className="block h-full">
      {/* http://localhost:3000/audience/fund-it/help-save-sheep */}

      {renderCardContent()}
    </Link>
  );
}

export default DigitalCard;

// import React from 'react'
// import { Link } from 'react-router-dom'

// interface DigitalCardProps {
//   slug: string;
//   title: string;
//   subtitle?: string;
//   image: string;
//   price?: number;
// }

// function DigitalCard({ slug, title, subtitle, image, price }: DigitalCardProps) {
  
//   // const formatPrice = (price: number) => {
    
//   //   return `NGN ${price.toLocaleString()}.00`;
//   // }
// const formatPrice = (price?: number) => {
//   if (price === undefined) return "Price on Request";
//   return `NGN ${price.toLocaleString()}.00`;
// }

//   // Cards that should not be wrapped in a div
//   const unwrappedCards = ['mentorship-session', 'my-new-template'];
//   // const unwrappedCards = ['my-new-template', 'mentorship-session'];
//   const shouldWrap = !unwrappedCards.includes(slug);

//   const renderCardContent = () => {
//     switch (slug) {
//       case "mentorship-session":
//         return (
//           <>
//             <p className=''>{title}</p>
//             {subtitle && <p className=''>{subtitle}</p>}
//             {/* <p className=''>{formatPrice(price!)}</p> */}
//             <p className=''>{formatPrice(price)}</p>

//             {image && <img src={image} alt={title} className='' />}
//           </>
//         );

//       case "my-new-template":
//         return (
//           <>
//             <p className=''>{title}</p>
//             {subtitle && <p className=''>{subtitle}</p>}
//             <p className=''>{formatPrice(price)}</p>
//             {image && <img src={image} alt={title} className='' />}
//           </>
//         );

//       // case "workspace-setup":
//       //   return (
//       //     <div className='bg'>
//       //       {image && <img src={image} alt={title} className='' />}
//       //       <p className=''>{title}</p>
//       //       {subtitle && <p className=''>{subtitle}</p>}
//       //       <p className=''>{formatPrice(price!)}</p>
//       //     </div>
//       //   );

//       // case "rolex-1":
//       //   return (
//       //     <div className=''>
//       //       <div className=''>
//       //         {image ? <img src={image} alt={title} className='' /> : <span>⌚</span>}
//       //       </div>
//       //       <p className=''>{title}</p>
//       //       {subtitle && <p className=''>{subtitle}</p>}
//       //       <p className=''>{formatPrice(price)}</p>
//       //     </div>
//       //   );

//       default: // Standard product card
//         return (
//           <div className=''>
//             <div className=''>
//               {image ? <img src={image} alt={title} className='' /> : <span></span>}
//             </div>
//             <p className=''>{title}</p>
//             {subtitle && <p className=''>{subtitle}</p>}
//             <p className=''>{formatPrice(price)}</p>
//           </div>
//         );
//     }
//   };

//   // For unwrapped cards, render directly without a wrapper div
//   if (!shouldWrap) {
//     return (
//       <Link to={`/gadgets-and-things/${slug}`} className="">
//         <div className='bg-red-300'>
//           {renderCardContent()}
//         </div>
//       </Link>
//     );
//   }

//   // For all other cards, wrap in a div
//   return (
//     <Link to={`/gadgets-and-things/${slug}`} className="">
//       {/* <div className="card-wrapper"> */}
//       <div className="bg-blue-300 my-16 grid grid-cols-2">
//         {renderCardContent()}
//       </div>
//     </Link>
//   );
// }

// export default DigitalCard;

// import { div } from 'motion/react-client';
// import React from 'react'
// import { useState, useEffect } from 'react'
// import { Link } from 'react-router-dom'

// interface DigitalCardProps {
//   slug: string;
//   title: string;
//   subtitle?: string;
//   // subtitle: string;
//   image: string;
//   price: number;
//   // styling: string;
// }

// // const DigitalCardStyling = 'bg-red-400'

// // function DigitalCard({title, image, price} : DigitalCardProps) {
// function DigitalCard({slug, title, subtitle, image, price } : DigitalCardProps) {

//   // interface GadgetsAndThingsAlias {

//   //   id: number;
//   //   title: string;
//   //   image: string;
//   //   price: number;
//   // }

//   //   const [gadgetsAndThings, setGadgetsAndThings] = useState<GadgetsAndThingsAlias[]>([]);

//   //   useEffect(() => {
//   //       // fetch("/gadgets-and-thingson")
//   //       fetch("/gadgets-and-things")
//   //           .then((res) => reson())  
//   //           .then((data) => setGadgetsAndThings(data));
//   //   }, []);

//   // console.log(gadgetsAndThings)

//   // <div>DigitalCard
//     // <div className='p-4'>
//     // <div className={styling}>
//       // <p>{title}</p>
//           {/* {gadgetsAndThings?.map(d => 
//           <div key={d.id}>
//             <p>{d.title}</p>

//           </div>
//           )} */}
//       // </div>
//   // </div>
//   // productLayoutConfig.ts
// // export interface ProductLayout {
// //   span: string;
// //   imageHeight: string;
// //   titleSize: string;
// //   priceSize: string;
// //   bgColor: string;
// // }

// // export const getProductLayout = (product: {
// //   id: number;
// //   title: string;
// //   price: number;
// //   slug: string;
// // }): ProductLayout => {
  
// //   switch (product.id) {
// //     case 0: // iPhone 7
// //       return {
// //         span: "col-span-1 row-span-1",
// //         imageHeight: "h-28",
// //         titleSize: "text-sm",
// //         priceSize: "text-xs",
// //         bgColor: "bg-gray-50"
// //       };
      
// //     case 1: // First Rolex (featured)
// //       return {
// //         span: "col-span-1 row-span-2",
// //         imageHeight: "h-40",
// //         titleSize: "text-sm",
// //         priceSize: "text-xs",
// //         bgColor: "bg-amber-50"
// //       };
      
// //     case 2: // Second Rolex
// //       return {
// //         span: "col-span-1 row-span-1",
// //         imageHeight: "h-24",
// //         titleSize: "text-sm",
// //         priceSize: "text-xs",
// //         bgColor: "bg-gray-50"
// //       };
      
// //     case 3: // MacBook
// //       return {
// //         span: "col-span-2 row-span-1",
// //         imageHeight: "h-32",
// //         titleSize: "text-base",
// //         priceSize: "text-sm",
// //         bgColor: "bg-blue-50"
// //       };
      
// //     case 4: // Sony Camera
// //       return {
// //         span: "col-span-2 row-span-1",
// //         imageHeight: "h-32",
// //         titleSize: "text-base",
// //         priceSize: "text-sm",
// //         bgColor: "bg-purple-50"
// //       };
      
// //     case 5: // Workspace Setup
// //       return {
// //         span: "col-span-2 row-span-2",
// //         imageHeight: "h-48",
// //         titleSize: "text-lg",
// //         priceSize: "text-base",
// //         bgColor: "bg-green-50"
// //       };
      
// //     default:
// //       return {
// //         span: "col-span-1 row-span-1",
// //         imageHeight: "h-24",
// //         titleSize: "text-sm",
// //         priceSize: "text-xs",
// //         bgColor: "bg-gray-50"
// //       };
// //   }
// // };

//   // const gridLayout = () => {

//   //       switch (slug) {
//   //           case "morning":
//   //               return <h1>Good Morning!</h1>;
//   //           case "afternoon":
//   //               return <h1>Good Afternoon!</h1>;
//   //           case "evening":
//   //               return <h1>Good Evening!</h1>;
//   //           default:
//   //               return <h1>Hello!</h1>;
//   //       }
//   // }

//   return (

//     <>
//       {/* <Link to={`/products/${slug}`}> */}
     
//           <div className='grid grid-cols-3 bg-red-400'>

//           <p>{title}</p>
//           {/* <p>{subtitle}</p> */}
          
//           <img src={image} alt={title} />
//         </div>
//     </>
//   )
// }

// export default DigitalCard