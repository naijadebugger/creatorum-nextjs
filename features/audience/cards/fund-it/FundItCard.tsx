  import React from 'react'
  // import { type GadgetsAndThingsFundItAlias } from '../../../../types/audience-view-types/fundIt.types'
  import { type GadgetsAndThingsFundItAlias } from '@/types/audience-types/fundIt.types';
  import Link from 'next/link'; 
  // import { Link } from 'react-router-dom';
  import Image from 'next/image'; 
  // import Button from '../../../../components/ui/audience/Button';
  import Button from '@/components/ui/audience/Button';

  function FundItCard({slug, title, subtitle, image, btnText, action}: GadgetsAndThingsFundItAlias) {

    const cardBtnStyling = 'bg-gradient-to-r from-[#2d8a64] to-[#4ade80] text-white font-semibold py-1.5 px-10 rounded-full shadow-lg shadow-emerald-200/50 hover:opacity-90 transition-opacity text-nowrap';

    const renderContent = () => {
      // Use a conditional or switch to check for the 'horizontal' layout cards
      if (slug === "cleanup-of-gulf-of-guinea") {
        return (
          <div className="flex items-center gap-x-4 shadow-sm rounded-3xl p-3 bg-white border border-gray-100 overflow-hidden">
            {image && (
      
              <Image 
                src={image.trim()}               
                alt={title} 
                className='object-cover rounded-2xl shrink-0' 
                width={100}
                height={100}
              />
            )}
            <div className='flex-1 flex flex-col gap-y-2'>
              <p className='font-bold text-sm leading-tight'>{title}</p>
              {subtitle && <p className='text-[10px] text-gray-500 line-clamp-2'>{subtitle}</p>}
              {/* <button className={`${cardBtnStyling} w-fit px-6 text-xs mt-1`}>
                {btnText}
              </button> */}
              <Button 
                btnTitle={btnText}
                customBtnStyling='w-fit px-6 text-xs mt-1'
              />
            </div>
          </div>
        );
    }

    // Default Card
    return (
      <div className="bg-white flex flex-col p-2 rounded-2xl border border-gray-100 shadow-sm h-full">
        <div className='bg-gray-50 h-32 rounded-xl mb-2 overflow-hidden'>
          {/* <img src={image} alt={title} className='w-full h-full object-cover' /> */}
          <Image 
            src={image.trim()}
            alt={title}
            className='w-full h-full object-cover'
            width={100}
            height={100}
          />
        </div>
        <div className="flex flex-col flex-1 justify-between gap-y-2 p-1">
          <div>
            <p className='font-bold text-[13px] leading-tight line-clamp-2'>{title}</p>
            {subtitle && <p className='text-[10px] text-gray-400 line-clamp-2 mt-1'>{subtitle}</p>}
          </div>
          {/* <button className={`${cardBtnStyling} w-full text-xs py-2`}>
            {btnText}
          </button> */}
          <Button
            btnTitle={btnText}
            // customBtnStyling='w-full text-xs py-2'
            // bg-gradient-to-r from-[#2d8a64] to-[#4ade80] text-white font-semibold py-1.5 px-10 rounded-full shadow-lg shadow-emerald-200/50 hover:opacity-90 transition-opacity text-nowrap
            customBtnStyling='!w-full !text-xs !py-2'
          />
        </div>
      </div>
    );
          }
      // }



    return (
      // <Link to={`/audience/gadgets-and-things/fund-it/${slug}`}>{renderContent()}</Link>
      <Link href={`/audience/fund-it/${slug}`} className="block h-full">
        {renderContent()}
      </Link>
    )
  }

  export default FundItCard