import React from 'react'
import { useState, useEffect } from 'react'
// import { useTabStore } from '../../../store/audience/useTabStore'
// import { useTabStore } from '@/features/audience/store/useTabStore'
import { useTabStore } from '@/store/audience/useTabStore'
// import DigitalIcon from '/images/audience-view-page/tab-links/digital-logo-iconify.png'
// import ProductsIcon from '/images/audience-view-page/tab-links/products-logo.png'
// import FundItIcon from '/images/audience-view-page/tab-links/fund-it-logo.png'
// import LinksIcon from '/images/audience-view-page/tab-links/link-logo.png'
// import { useAudienceTab } from '../../../context/audience-view-context/AudienceViewTabContext'
// import { type TabType} from '../../../context/audience-view-context/AudienceViewTabContext'

interface TabLinksProps {
    activeTab: string;
    onTabChange: (tabName: string) => void;
}

function TabLinks({ activeTab, onTabChange }: TabLinksProps) {
    // const { activeTab, setActiveTab } = useAudienceTab();

    // const activeTab = useTabStore((state) => state.activeTab);
    // const setAudienceTab = useTabStore((state) => state.setAudienceTab)

    // const activeTab = useTabStore((state) => state.activeTab);
    const setAudienceTab = useTabStore((state) => state.setAudienceTab);

    // const { activeTab, setAudienceTab } = useTabStore()


    // const handleSwitchTabs = <TabType>(arg: TabType): void => {
//     JSX element 'TabType' has no corresponding closing tag.ts(17008)
// 'TabType' only refers to a type, but is being used as a value here.ts(2693)
// any
    // const handleSwitchTabs = <TabType,>(arg: TabType): void => {
    // const handleSwitchTabs = <T extends TabType>(arg: T): void => {

    //always returns an array (tuple) of all arguments, you have to tell TypeScript to grab the first one in that list
    // setAudienceTab: (tab) has only one arg, so we grab the type of the first element
    // const handleSwitchTabs = (arg: Parameters<typeof setAudienceTab>[0]): void => { 
    const handleSwitchTabs = (arg: Parameters<typeof setAudienceTab>[0]): void => {
        // type TabType = 'digital' | 'products' | 'fundIt' | 'links';
        // setActiveTab(arg)
        setAudienceTab(arg)
        onTabChange(arg);// Update the URL via the parent's function
    }

    const DigitalIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="14" height="20" x="5" y="2" rx="2" ry="2"/>
        <path d="M12 18h.01"/>
        </svg>
    );

    const ProductsIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
        <path d="M3 6h18"/>
        <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
    );

    const FundItIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
        </svg>
    );

    const LinksIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
        </svg>
    );

    const tabLinks = [
        {id: "digital", title: "Digital", icon: DigitalIcon}, 
        {id: "products", title: "Products", icon: ProductsIcon},
        {id: "fundIt", title: "Fund it", icon: FundItIcon},
        {id: "links", title: "Links", icon: LinksIcon},
    ]

    // DigitalTab icon
//     <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
// <path d="M10.7998 0C11.0513 0 11.2883 0.118303 11.4395 0.319336L13.4395 2.98633C13.5432 3.12472 13.5995 3.29381 13.5996 3.4668V12.7998C13.5996 13.3655 13.3746 13.9085 12.9746 14.3086C12.5746 14.7084 12.0323 14.9335 11.4668 14.9336H2.13281C1.56729 14.9335 1.02497 14.7084 0.625 14.3086C0.225024 13.9085 0 13.3655 0 12.7998V3.4668C7.05703e-05 3.29381 0.0563636 3.12472 0.160156 2.98633L2.16016 0.319336L2.2207 0.248047C2.37071 0.0906703 2.57968 6.53202e-08 2.7998 0H10.7998ZM1.59961 12.7998C1.59961 12.9411 1.65604 13.0768 1.75586 13.1768C1.8558 13.2767 1.99148 13.3329 2.13281 13.333H11.4668C11.6081 13.3329 11.7438 13.2767 11.8438 13.1768C11.9436 13.0768 12 12.9411 12 12.7998V4.2666H1.59961V12.7998ZM9.4668 5.33301C9.90826 5.33318 10.2662 5.69139 10.2666 6.13281C10.2666 7.05208 9.9009 7.93389 9.25098 8.58398C8.60085 9.23411 7.71922 9.59961 6.7998 9.59961C5.88039 9.59961 4.99876 9.23411 4.34863 8.58398C3.69871 7.93389 3.33301 7.05208 3.33301 6.13281C3.33336 5.69139 3.69135 5.33318 4.13281 5.33301C4.54674 5.33301 4.88824 5.64773 4.92969 6.05078L4.94238 6.31738C4.9847 6.74469 5.17338 7.14686 5.47949 7.45312C5.82956 7.80319 6.30473 8 6.7998 8C7.29488 8 7.77005 7.80319 8.12012 7.45312C8.42623 7.14686 8.61491 6.74469 8.65723 6.31738L8.66992 6.05078C8.71137 5.64773 9.05287 5.33301 9.4668 5.33301ZM2.39941 2.66602H11.2002L10.3994 1.59961H3.2002L2.39941 2.66602Z" fill="#2C2C2C"/>
// </svg>


    
    // ${tabLink.id === activeTab && ' border-b-8 border-b-[#1F7F5C]'}    
  return (
    <nav className='grid grid-cols-4 items-center py-4 px-2'>
        {tabLinks?.map(tabLink => 
            <div
                key={tabLink.title} 
                // onClick={() => handleSwitchTabs(tabLink.id as TabType)}
                // onClick={() => handleSwitchTabs(tabLink.id as activeTab)}
                onClick={() => handleSwitchTabs(tabLink.id as Parameters<typeof setAudienceTab>[0])}
                
                
                className={`flex items-center justify-center gap-2 cursor-pointer
                ${tabLink.id === activeTab 
                ? 'text-[#1F7F5C] relative after:content-[""] after:absolute after:-bottom-2 after:left-0 after:h-1 after:w-full after:rounded-full after:bg-gradient-to-r after:from-[#1F7F5C] after:to-[#4ade80]' 
                : 'text-gray-600'}

                `}
            >
                {/* <img src={tabLink.src} width='20' height='20' alt={tabLink.title} /> */}
                <tabLink.icon />
                <p className='text-sm font-medium'>{tabLink.title}</p>
            </div>
        )}
    </nav>
  )
}

export default TabLinks