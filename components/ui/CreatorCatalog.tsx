import React from 'react'
import Image from 'next/image'
import CreatorCatalogImg from '../../assets/landing-page/creator-catalog/creator-catalog.jpeg'

function CreatorCatalog() {
  return (
    <div>
    
        <div className='space-y-3 text-left'>
            {/* <div> */}
                <p className='font-bold text-xl text-center'>Effortless Storefront Setup</p>
            {/* </div> */}

            <div className='space-y-1'>
                <p>No coding. No complexity.</p>
                <p>
                    Create your CSF (creator storefront) in minutes, add products, and start selling immediately.
                    Everything is optimized to help you make your first sales faster.
                </p>
            </div>

            {/* <img 
            src={CreatorCatalogImg}
            alt="creator catalog" 
            // className='size-full'
            /> */}
            <Image 
                src='/assets/landing-page/creator-catalog/creator-catalog.jpeg'
                alt="creator catalog" 
                className=''
                // className='size-full' // for Next.s to stop giving error when i run the code 
                width={400} // Now TS and the Browser are happy
                height={200}
            />
            <p className='font-bold text-xl text-center'>Effortless Checkout Experience</p>
            <div className='space-y-1'>
                <p>Your audience shouldn’t struggle to buy from you.</p>

                <p>With a fast, seamless checkout flow, customers can complete purchases in seconds.
                Designed to reduce friction and increase conversions.</p>
            </div>
        </div>

    </div>
  )
}

export default CreatorCatalog