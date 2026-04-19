'use client'

import DigitalTab from '../../features/audience/tabs/DigitalTab'
import LinksTab from '../../features/audience/tabs/LinksTab'
import FundItTab from '../../features/audience/tabs/FundItTab'
import ProductsTab from '../../features/audience/tabs/ProductsTab'
import TabLinks from '../../features/audience/layout/TabLinks'
import SearchBar from '../../components/ui/audience/SearchBar'
import { useTabStore } from '../../store/audience/useTabStore'
import { GadgetsAndThingsProductsAlias } from '@/types/audience-types'
import { GadgetsAndThingsDigitalAlias } from '@/types/audience-types'
import { GadgetsAndThingsFundItAlias } from '@/types/audience-types/fundIt.types'
import { GadgetsAndThingsExternalLinksAlias } from '@/types/audience-types'


interface AudienceViewProps {
    initialPhysicalProducts: GadgetsAndThingsProductsAlias[];
    initialDigitalProducts: GadgetsAndThingsDigitalAlias[];
    initialFundItProjects: GadgetsAndThingsFundItAlias[];
    initialExternalLinks: GadgetsAndThingsExternalLinksAlias[];
}

function AudienceView({initialPhysicalProducts, initialDigitalProducts, initialFundItProjects, initialExternalLinks}: AudienceViewProps) {
    const activeAudienceTab = useTabStore((state) => state.activeAudienceTab);

    const renderTab = () => {
        switch (activeAudienceTab) {
            case "links": 
                return <LinksTab />

            case "fundIt":
                return <FundItTab initialFundItProjects={initialFundItProjects}/>
                // return <FundItTab />

            case "products":
                return <ProductsTab initialPhysicalProductsData={initialPhysicalProducts} />

            case "digital":
                return <DigitalTab initialDigitalData={initialDigitalProducts} />
            default: 

            return <h1>TabNotFound</h1>
        }
    }


    return (
        <div className=''>
            <TabLinks />
            <SearchBar />

            {renderTab()}
        </div>
    )
}

export default AudienceView