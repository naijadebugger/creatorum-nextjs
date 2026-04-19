'use client'

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ProductService } from "../../services/productService";
// import { gadgetsAndThingsDigital } from '@/features/audience/data/gadgets-and-things';
import { type GadgetsAndThingsDigitalAlias } from '@/types/audience-types';
import Form from '@/components/ui/audience/Form';
import Image from 'next/image';

function DigitalDetails() {
    
    let params = useParams();
    const slug = params?.slug as string;

    // Fetch the specific product via Service   
    const { data: product, isLoading, error } = useQuery({
        queryKey: ['product', slug],
        queryFn: () => ProductService.getProductBySlug(slug),
    });

    // Fetch "More from this creator" via Service
    const { data: allProducts } = useQuery({
        queryKey: ['all-products'],
        queryFn: () => ProductService.getAllDigitalProducts(),
    });


    // if (isLoading) return <div className="p-4 animate-pulse">Loading Product...</div>;
    // if (error || !product) return <div className="p-4">Product not found.</div>;

    // let productDetails = (gadgetsAndThingsDigital as GadgetsAndThingsDigitalAlias[]).find(item => item.slug === slug);
    // console.log("DigitalDetails", productDetails)

  return (
    <div className='p-4'>
        <div>

            {/* <img src={productDetails?.image} alt=""  className='size-full'/> */}
            <Image 
                src={product?.image as string}
                alt={product?.title as string}
                // width={'full'}
                // fill
                // width={200}
                // fill
                // height={200}
        //         // fill
        // className="object-cover" // Using Tailwind for object-fit
        // sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                // className="object-cover"
                // priority // Loads this hero image first
                
                width={300} // Required props, but overridden by style
                height={100}
            />

            {/* <p>{productDetails?.subtitle}</p> */}
            <p>{product?.subtitle}</p>
            {/* <Form activeProduct={productDetails} isEmailVisible={true} isPickupDestinationVisible={false} /> */}
            <Form activeProduct={product} isEmailVisible={true} isPickupDestinationVisible={false} />

             {/* Recommendations Section */}
            <div>
                <p className='font-bold'>More From This Creator</p>
                <p>Hello World</p>
                {allProducts?.filter(item => item.slug !== slug).slice(0,3).map(d =>
                    <div key={d.slug} className='my-3'>
                        {/* <img src={d.image} alt={d.title} /> */}
                        <Image 
                            src={d.image}
                            alt={d.title}
                            // fill
                            width={300}
                            height={100}
                        />
                        <p>{d.title}</p>
                    </div>
                )}
            </div>
        </div>
    </div>
    
  )
}

export default DigitalDetails

// useParams(): In Next.js, useParams is part of the next/navigation package. It works very similarly, but it's built to work with the app/ directory.

// Safety Check: I added if (!productDetails). This prevents the app from crashing if someone types a fake slug in the URL (like creatorum.com/digital/fake-product).

// Import Alias: Using @/features/... and @/components/... makes sure your imports work regardless of how deep this file is nested.