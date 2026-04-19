import React, { useState } from 'react'
// import { gadgetsAndThingsLinks } from '@/features/audience/data/gadgets-and-things';
import { X } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { ProductService } from '../services/productService';
// import { type GadgetsAndThingsLinksAlias } from '@/types/audience-types';

// function LinksTab({products}: {products: GadgetsAndThingsLinksAlias[]}) {
  // function LinksTab({products}: {: any[]}) {
  function LinksTab() {
  
    const [isRedirectNoticeActive, setIsRedirectNoticeActive] = useState<boolean>(false);
    const [activeTarget, setActiveTarget] = useState({ title: '', url: '' });
    

  const { data : externalLinks, isLoading, error } = useQuery({
    queryKey: ['external-links'],
    queryFn: ProductService.getExternalLinks,
  })

  const handleKebabMenu = (action: string, title: string, url: string) => {
    if(action !== 'EXTERNAL_LINK') return; // i haven't handle the other links
    console.log("handleKebabMenu menu");
    setActiveTarget({ title, url });
    setIsRedirectNoticeActive(true);

  }

  if (isLoading) return <div className="p-10 animate-pulse text-center">Loading External links...</div>;
  if (error) return <div className="text-center text-red-500">Failed to External links.</div>;

  return (
  <div className='relative p-4 space-y-4 min-h-screen w-full'>
  {externalLinks?.map(link => 
    <div 
      // key={link.id} 
      key={link.slug}
      className='flex items-center gap-x-4 p-4 bg-white rounded-[1.5rem] shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-50'
    >
      {/* Icon */}
      <div className='flex-shrink-0'>
        <img className='h-14 w-14 rounded-2xl object-cover' src={link.image} alt={link.title} />
      </div>

      <div className='flex-grow min-w-0'>
        <p className='text-[15px] font-semibold text-gray-800 truncate'>{link.title}</p>
        <p className='text-[13px] text-gray-500 line-clamp-2 leading-tight'>{link.subtitle}</p>
      </div>

      <button 
        onClick={() => handleKebabMenu(link.action, link.title, link.url)} 
        className='flex-shrink-0 p-2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer'
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" d="M12 12h.01m0-7h.01m0 14h.01"/>
        </svg>
      </button>
    </div>
  )}

  {/* {isRedirectNoticeActive && (
    <RedirectNotice />
  )} */}

  {/* {isRedirectNoticeActive && (
  <RedirectNotice 
    targetName="Sony’s Sign Up Referral" 
    url="https://sony.com/example"
    onClose={() => setIsRedirectNoticeActive(false)} 
  />
)} */}
      {isRedirectNoticeActive && (
        <div className='fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4'>
          <div className='relative w-full max-w-[360px] bg-white rounded-[2.5rem] p-8 shadow-2xl animate-fade-in-scale'>
            
            <div className='absolute top-6 right-8'>
              <button 
                onClick={() => setIsRedirectNoticeActive(false)}
                className='flex items-center gap-1 text-neutral-400 hover:text-neutral-600 transition-colors cursor-pointer'
              >
                <X size={24} strokeWidth={1.5} />
                <span className='text-lg font-medium'>Back</span>
              </button>
            </div>

            {/* Content Body */}
            <div className='mt-12 mb-10 text-center space-y-2'>
              <p className='text-[17px] text-neutral-800 font-medium'>
                You’re about to be re-directed to:
              </p>
              <a 
                href={activeTarget.url} 
                className='block text-[17px] text-blue-500 underline decoration-1 underline-offset-4'
                target="_blank"
                rel="noopener noreferrer"
              >
                {activeTarget.title}
              </a>
            </div>

            <a
              href={activeTarget.url}
              target="_blank"
              rel="noopener noreferrer"
              className='block w-full py-4 text-center text-white font-bold text-xl rounded-full bg-gradient-to-r from-[#2BB673] to-[#26D07C] shadow-[0_8px_20px_rgba(38,208,124,0.3)] hover:brightness-105 transition-all'
            >
              Continue
            </a>
          </div>
        </div>
      )}


</div>
  )
}


export default LinksTab