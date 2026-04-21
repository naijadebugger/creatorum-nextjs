'use client'

import React from 'react'
import { useQuery } from "@tanstack/react-query"
// import { ProductService } from "../../services/productService"
import { ProductService } from '../services/productService'
import FundItCard from '../cards/fund-it/FundItCard'

// import React from 'react'
import { type GadgetsAndThingsFundItAlias } from '@/types/audience-types/'
// import { gadgetsAndThingsFundIt } from '@/features/audience/data/gadgets-and-things';

interface FundItTabProps{
  initialFundItProjects: GadgetsAndThingsFundItAlias[]
}


// function FundItTab({ initialFundItProjects }: FundItTabProps) {  
function FundItTab({ initialFundItProjects }: FundItTabProps) {
  const { data: projects, isLoading, error } = useQuery({
    queryKey: ['fund-it-projects'],
    queryFn: ProductService.getFundItProjects,
    initialData: initialFundItProjects,
  });

  // cards at the bottom grid
  const gridSlugs = ['contribute', 'funding'];

  // filter the data coming from Supabase instead of the local file
  // const gridCards = (gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).filter(p => gridSlugs.includes(p.slug));
  const gridCards = projects?.filter(p => gridSlugs.includes(p.slug)) || [];

  // const regularCards = (gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).filter(p => !gridSlugs.includes(p.slug));
  const regularCards = projects?.filter(p => !gridSlugs.includes(p.slug)) || [];
    
  // console.log("regularCards", regularCards)


  if (isLoading) return <div className="p-10 animate-pulse text-center">Loading campaigns...</div>;
  if (error) return <div className="p-10 text-center text-red-500">Failed to load projects.</div>;

  if (!initialFundItProjects || initialFundItProjects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-20 border-2 border-dashed border-gray-200 rounded-xl">
        <p className="text-gray-500 mb-4">No projects yet. Start your first campaign!</p>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">Create Project</button>
      </div>
    );
  }

  

  return (
  // <div className='min-h-screen p-4 space-y-6 bg-[#F9FBFA]'>
  //   {/* Top Section: Flex column for the large/horizontal cards */}
  //   <div className="space-y-4">
  //     {regularCards.map(card => (
  //       <FundItCard key={card.id} {...card} subtitle={card.subtitle || ""} />
  //     ))}
  //   </div>

  //   {/* Bottom Section: 2-column grid for the small square cards */}
  //   <div className="grid grid-cols-2 gap-4">
  //     {gridCards.map(card => (
  //       <FundItCard key={card.id} {...card} subtitle={card.subtitle || ""} />
  //     ))}
  //   </div>
  // </div>

  <div className='min-h-screen p-4 space-y-6 bg-[#F9FBFA]'>
      {/* Top Section: Large Horizontal cards */}
      <div className="space-y-4">
        {regularCards.map(card => (
          <FundItCard 
            key={card.id} 
            {...card} 
            subtitle={card.subtitle || ""} 
            btnText={card.btn_text}
          />
        ))}
      </div>

      {/* Bottom Section: 2-column grid */}
      <div className="grid grid-cols-2 gap-4">
        {gridCards.map(card => (
          <FundItCard 
            key={card.id} 
            {...card} 
            subtitle={card.subtitle || ""} 
            btnText={card.btn_text} 
          />
        ))}
      </div>
    </div>
);
}

export default FundItTab