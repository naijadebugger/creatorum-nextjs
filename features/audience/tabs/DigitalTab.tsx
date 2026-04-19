import React from 'react'
import { useState, useEffect } from 'react'
// import { gadgetsAndThingsDigital } from '@/features/audience/data/gadgets-and-things';
// import { gadgetsAndThingsDigital } from '@/features/audience/data/gadgets-and-things';
import DigitalCard from '../cards/digital/DigitalCard'
import { type GadgetsAndThingsDigitalAlias } from '../../../types/audience-types/digital.types';
import { ProductService } from '../services/productService';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';

interface DigitalTabProps {
    initialDigitalData: GadgetsAndThingsDigitalAlias[];
}

function DigitalTab({ initialDigitalData } : DigitalTabProps) {

    const params = useParams();
    const slug = params?.slug as string;

    const { data: product, isLoading, error } = useQuery({
        queryKey: ['product', slug],
        // queryFn: () => ProductService.getProductBySlug(slug),
        // queryFn: () => ProductService.getAllDigitalProducts(slug),
        queryFn: () => ProductService.getAllDigitalProducts(),
        initialData: initialDigitalData, 
    });

    console.log('product', product)


 
    // special cards
    const mentorshipSession = product?.find(p => p.slug === 'mentorship-session');
    const myNewTemplate = product?.find(p => p.slug === 'my-new-template');

    // const mentorshipSession = slug === "mentorship-session" ? product : null;
    // const myNewTemplate =  slug === "my-new-template" ? product : null;

    
    // regular cards
    const regularDigitals = product?.filter(p => 
        p.slug !== 'mentorship-session' && p.slug !== 'my-new-template'
    );

    // const regularDigitals = (slug !== 'mentorship-session' && slug !== 'my-new-template') || null;
    // const regularDigital = (slug !== 'mentorship-session' && slug !== 'my-new-template') ? product : null;

    if (isLoading) return <div className="p-10 animate-pulse text-center">Loading Products...</div>;
    if (error) return <div className="p-10 text-center text-red-500">Product not found.</div>;

    return (
    // <div className="max-w-md mx-auto bg-white min-h-screen">
    <div className="bg-white min-h-screen">
        

      {/* Digitals display with specific order */}
      <div className='px-4 pb-6 space-y-6'>
          
          {/* "mentorship session" at the top */}
          {mentorshipSession && (
              <div className="w-full">
                  <DigitalCard
                        key={mentorshipSession.id}
                        id={mentorshipSession.id}
                        slug={mentorshipSession.slug}
                        title={mentorshipSession.title}
                        subtitle={mentorshipSession.subtitle || ""}
                        image={mentorshipSession.image}
                        price={mentorshipSession.price ?? 0}
                        btnText={mentorshipSession.btnText}
                        action={mentorshipSession.action}
                  />
              </div>
          )}

          {/* regular cards in the middle, wrapped in a grid */}
          {(regularDigitals !== undefined && regularDigitals?.length > 0) && (
              <div className="grid grid-cols-2 gap-3">
                  {regularDigitals.map(p => (
                      <DigitalCard 
                          key={p.id}
                          id={p.id}
                          slug={p.slug}
                          title={p.title}
                          subtitle={p.subtitle || ""}
                          image={p.image}
                          price={p.price ?? 0}
                          btnText={p.btnText}
                          action={p.action}
                      />
                  ))}
              </div>                  

          )}

          {/* "my new template" at the bottom */}
          {myNewTemplate && (
              <div className="w-full">
                  <DigitalCard 
                      key={myNewTemplate.id}
                      id={myNewTemplate.id}
                      slug={myNewTemplate.slug}
                      title={myNewTemplate.title}
                      subtitle={myNewTemplate.subtitle || ""}
                      image={myNewTemplate.image}
                      price={myNewTemplate.price ?? 0}
                      btnText={myNewTemplate.btnText}
                      action={myNewTemplate.action}
                  />
              </div>
          )}
      </div>
    </div>
    )
}

export default DigitalTab