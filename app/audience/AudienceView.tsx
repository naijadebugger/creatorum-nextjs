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
import { useSearchParams, useRouter, usePathname } from 'next/navigation'

//git commit -m implement URL-based navigation for Audience Page
interface AudienceViewProps {
    initialPhysicalProducts: GadgetsAndThingsProductsAlias[];
    initialDigitalProducts: GadgetsAndThingsDigitalAlias[];
    initialFundItProjects: GadgetsAndThingsFundItAlias[];
    initialExternalLinks: GadgetsAndThingsExternalLinksAlias[];
}

// function AudienceView({initialPhysicalProducts, initialDigitalProducts, initialFundItProjects, initialExternalLinks}: AudienceViewProps) {
export default function AudienceView({ initialPhysicalProducts, ...props }: AudienceViewProps) {
    // const activeTab = useTabStore((state) => state.activeTab);
    

    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    console.log("searchParams", searchParams)

    // Get the tab from the URL, or default to "digital"
    const activeTab = searchParams.get('tab') || 'digital';

    const handleTabChange = (tabName: string) => {
        // create a new URL search string
        const params = new URLSearchParams(searchParams);
        params.set('tab', tabName);
        router.push(`${pathname}?${params.toString()}`, { scroll: false }); // update the URL without a full page reload
    };

    const renderTab = () => {
        
        switch (activeTab) {
            // Use 'activeTab' from the URL instead of the local Zustand state
            case "links": return <LinksTab />

            // case "fundIt": return <FundItTab initialFundItProjects={initialFundItProjects}/>
            case "fundIt": return <FundItTab initialFundItProjects={props.initialFundItProjects}/>;
                // return <FundItTab />

            // case "products": return <ProductsTab initialPhysicalProductsData={initialPhysicalProducts} />
            case "products": return <ProductsTab initialPhysicalProductsData={initialPhysicalProducts} />;


            // case "digital": return <DigitalTab initialDigitalData={initialDigitalProducts} />
            case "digital": return <DigitalTab initialDigitalData={props.initialDigitalProducts} />;

            default: 

            return <h1>TabNotFound</h1>
        }
    }


    return (
        <div className=''>
            {/* <TabLinks /> */}
            <TabLinks activeTab={activeTab} onTabChange={handleTabChange} />
            <SearchBar />

            {renderTab()}
        </div>
    )
}
