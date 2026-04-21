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

    const activeTab = searchParams.get('tab') || 'digital';

    const handleTabChange = (tabName: string) => {
        const params = new URLSearchParams(searchParams);
        params.set('tab', tabName);
        router.push(`${pathname}?${params.toString()}`, { scroll: false }); 
    };

    const renderTab = () => {
        
        switch (activeTab) {
            case "links": return <LinksTab />
            case "fundIt": return <FundItTab initialFundItProjects={props.initialFundItProjects}/>;
            case "products": return <ProductsTab initialPhysicalProductsData={initialPhysicalProducts} />;
            case "digital": return <DigitalTab initialDigitalData={props.initialDigitalProducts} />;

            default: return <h1>TabNotFound</h1>
        }
    }


    return (
        <div className=''>
            <TabLinks activeTab={activeTab} onTabChange={handleTabChange} />
            <SearchBar />

            {renderTab()}
        </div>
    )
}
