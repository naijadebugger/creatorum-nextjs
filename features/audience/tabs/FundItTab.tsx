import React from 'react'
import { type GadgetsAndThingsFundItAlias } from '../../../types/audience-view-types/fundIt.types'
import { gadgetsAndThingsFundIt } from '../../../../data/audience-view/gadgets-and-things'
import FundItCard from '../cards/fund-it/FundItCard';


function FundItTab() {  

  // structuring the layout may break it in the future because the expected item from the API can change
  
  // cards at the bottom grid
  const gridSlugs = ['contribute', 'funding'];
  const gridCards = (gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).filter(p => gridSlugs.includes(p.slug));

  const regularCards = (gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).filter(p => !gridSlugs.includes(p.slug));
    
  console.log("regularCards", regularCards)


  return (
  <div className='min-h-screen p-4 space-y-6 bg-[#F9FBFA]'>
    {/* Top Section: Flex column for the large/horizontal cards */}
    <div className="space-y-4">
      {regularCards.map(card => (
        <FundItCard key={card.id} {...card} subtitle={card.subtitle || ""} />
      ))}
    </div>

    {/* Bottom Section: 2-column grid for the small square cards */}
    <div className="grid grid-cols-2 gap-4">
      {gridCards.map(card => (
        <FundItCard key={card.id} {...card} subtitle={card.subtitle || ""} />
      ))}
    </div>
  </div>
);
}

export default FundItTab