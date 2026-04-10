'use client'

import React from 'react'
import { useState, useEffect } from 'react'
import DigitalTab from '../../features/audience/tabs/DigitalTab'
import LinksTab from '../../features/audience/tabs/LinksTab'
import FundItTab from '../../features/audience/tabs/FundItTab'
import ProductsTab from '../../features/audience/tabs/ProductsTab'
// import { useAudienceTab } from '../../context/audience-view-context/AudienceViewTabContext'
import Header from '../../components/ui/AppHeader'
import ProfileSection from '../../components/ui/ProfileSection'
import TabLinks from '../../features/audience/layout/TabLinks'
import SearchBar from '../../components/ui/audience/SearchBar'
import ShareModal from '../../components/modals/ShareModal'
import UserProfileCard from '../../components/ui/UserProfileCard'
import { useTabStore } from '../../store/audience/useTabStore'
// import { gadgetsAndThingsProducts } from '../../data/audience/gadgets-and-things'

function AudienceView() {
    // const { activeTab,setActiveTab } = useAudienceTab();
    const activeAudienceTab = useTabStore((state) => state.activeAudienceTab);

    const renderTab = () => {
        switch (activeAudienceTab) {
            case "links": 
                return <LinksTab />

            case "fundIt":
                return <FundItTab />

            case "products":
                return <ProductsTab />

            case "digital":
                return <DigitalTab/>
            default: 

            return <h1>TabNotFound</h1>
        }
    }


    return (
        <div className=''>
            {/* <ProfileSection /> */}
            {/* <UserProfileCard /> */}
            {/* tab links */} <TabLinks />
            {/* search Digitals header */} <SearchBar />

      
            {renderTab()}
        </div>
        // </>
    )
}

export default AudienceView