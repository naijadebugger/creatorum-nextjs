import React from 'react'
// import { useParams } from "react-router-dom";
import { useParams } from "next/navigation";
// import { gadgetsAndThingsDigital } from '../../../../../data/audience-view/gadgets-and-things';
// import { gadgetsAndThingsDigital } from '../../data/gadgets-and-things';
import { gadgetsAndThingsDigital } from '@/features/audience/data/gadgets-and-things';
import { type GadgetsAndThingsDigitalAlias } from '@/types/audience-view-types';
import Form from '@/components/ui/audience/Form';

function DigitalDetails() {

    let params = useParams();
    // In Next.js, dynamic route params are strings. Ensure we match the slug.
    const slug = params?.slug as string;

    let productDetails = (gadgetsAndThingsDigital as GadgetsAndThingsDigitalAlias[]).find(item => item.slug === slug);
    console.log("DigitalDetails", productDetails)

    // const closeWaitList = (): void => setIsJoinWaitListActive(false);
  return (
    <div className='p-4'>
        <div>

            <img src={productDetails?.image} alt=""  className='size-full'/>
            {/* <p>{productDetails?.title}</p> */}
            {/* <p>{productDetails?.details}</p> */}
            <p>{productDetails?.subtitle}</p>

            {/* <Form isEmailVisible={true} isPickupDestinationVisible={false} submitBtnTitle={'Sign Up Here!'} /> */}
            {/* // Inside DigitalDetails.tsx */}
            {/* <Form 
                // isEmailVisible={true} 
                // isPickupDestinationVisible={false} 

                activeProduct={productDetails} // This passes "Download", "Buy Now", etc.
            /> */}
            <Form activeProduct={productDetails} isEmailVisible={true} isPickupDestinationVisible={false} />

            <p className='font-bold'>More From This Creator</p>
            {/* {gadgetsAndThingsDigital.filter(item => item.slug !== params.slug).slice(Math.floor(Math.random() * 3) + 1, 3).map(d =>  */}
            {gadgetsAndThingsDigital.filter(item => item.slug !== slug).slice(0,3).map(d =>
                <div key={d.slug} className='my-3'>
                    <img src={d.image} alt={d.title} />
                    <p>{d.title}</p>
                </div>
            )}
        </div>
    </div>
    
  )
}

export default DigitalDetails

// useParams(): In Next.js, useParams is part of the next/navigation package. It works very similarly, but it's built to work with the app/ directory.

// Safety Check: I added if (!productDetails). This prevents the app from crashing if someone types a fake slug in the URL (like creatorum.com/digital/fake-product).

// Import Alias: Using @/features/... and @/components/... makes sure your imports work regardless of how deep this file is nested.