import AudienceView from './AudienceView';
import { supabase } from '@/lib/supabaseClient'; // Adjust based on your setup
import { GadgetsAndThingsDigitalAlias, GadgetsAndThingsProductsAlias, GadgetsAndThingsExternalLinksAlias, GadgetsAndThingsFundItAlias } from '@/types/audience-types';
import { Suspense } from 'react';

export const revalidate = 60; //tells Next.js to cache the page but check for updates every 60 seconds

export default async function Page() {
    // fetch data here on the server
    const { data: physicalProducts }  = await supabase
    // .from('physical_products').select('*') as GadgetsAndThingsProductsAlias[] | null;
    .from('physical_products').select('*')
    .returns<GadgetsAndThingsProductsAlias[]>();

    // const { data: digital } = await supabase.from('digital_products').select('*');
    // const { data: externalLinks } = await supabase.from('external_links').select('*');
    
    const { data: digitalProducts } = await supabase
    .from('digital_products')
    .select('*')
    .returns<GadgetsAndThingsDigitalAlias[]>();

    const { data: externalLinks } = await supabase
    .from('external_links')
    .select('*')
    .returns<GadgetsAndThingsExternalLinksAlias[]>();

    const { data: fundItProjects } = await supabase
    .from('fund_it_projects')
    .select('*')
    .returns<GadgetsAndThingsFundItAlias[]>();
        

    return (
        // <AudienceView 
        //     // initialPhysicalProducts={physicalProducts} 
        //     initialPhysicalProducts={physicalProducts || []}
        //     // initialDigital={digital} 
        // />
        <Suspense fallback={<div className="p-10 text-center">Loading Storefront...</div>}>
            <AudienceView 
                initialPhysicalProducts={physicalProducts || []}
                initialDigitalProducts={digitalProducts || []}
                initialFundItProjects={fundItProjects || []}
                initialExternalLinks={externalLinks || []}
                />
        </Suspense>
    );
}