// import React from 'react'
// import Header from '../layout/Header'
// import ProfileSection from '../layout/ProfileSection'
// import TabLinks from '../layout/TabLinks'
// import SearchBar from '../ui/SearchBar'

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
//   return (
//     <div className="bg-white min-h-screen">
//       {/* header with back button */}
//       <Header />

//       {/* profile section with quote */}
//       <ProfileSection />

//       {/* tab links */}
//       <TabLinks />

//       {/* search Digitals header */}
//       <SearchBar />

//       {/* Digitals display with specific order */}


//     </div>
//   )
// }

// export default DigitalCard

import React from 'react'
import { useState, useEffect } from 'react'
// import { gadgetsAndThingsDigital } from '@/features/audience/data/gadgets-and-things';
import { gadgetsAndThingsDigital } from '@/features/audience/data/gadgets-and-things';
import DigitalCard from '../cards/digital/DigitalCard'
import TabLinks from '../layout/TabLinks';
import ProfileSection from '../../../components/ui/ProfileSection';
import Header from '../layout/Header';
import SearchBar from '../../../components/ui/audience/SearchBar';
import { type GadgetsAndThingsDigitalAlias } from '../../../types/audience-types/digital.types';

function DigitalTab() {
    // interface ActiveTab {
    //     tab :
    // }
    // const [ aciveTab, setActiveTab ] = useState<string>("digital")
    // const [ activeTab, setActiveTab ] = useState<"Digital" | "Digitals" | "Fund it" | "Links" >("Digital");


 
    // special cards
    const mentorshipSession = (gadgetsAndThingsDigital as GadgetsAndThingsDigitalAlias[]).find(p => p.slug === 'mentorship-session');
    const myNewTemplate = (gadgetsAndThingsDigital as GadgetsAndThingsDigitalAlias[]).find(p => p.slug === 'my-new-template');
    
    // regular cards
    const regularDigitals = (gadgetsAndThingsDigital as GadgetsAndThingsDigitalAlias[]).filter(p => 
        p.slug !== 'mentorship-session' && p.slug !== 'my-new-template'
    );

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
          {regularDigitals.length > 0 && (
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