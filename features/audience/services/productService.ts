// Data Service (The Buffer)
// Instead of importing gadgetsAndThingsDigital directly into components, I created this service file. 
// This is where I'll plug in" the real backend later.
// import { gadgetsAndThingsDigital } from "../data/gadgets-and-things";
import { 
  GadgetsAndThingsDigitalAlias,
  GadgetsAndThingsExternalLinksAlias,
  GadgetsAndThingsProductsAlias
} from "@/types/audience-types";
import { supabase } from "@/lib/supabaseClient";
import { GadgetsAndThingsFundItAlias } from "@/types/audience-types/fundIt.types";

export const ProductService = {
    
  // Fetch all digital products for the tab view
  getAllDigitalProducts: async (): Promise<GadgetsAndThingsDigitalAlias[]> => {
    const { data, error } = await supabase
    .from('digital_products')
    .select('*');

    if (error) throw new Error(error.message);
    return data || [];
  },

  // Fetch a specific product by slug for the details page
  getProductBySlug: async (slug: string): Promise<GadgetsAndThingsDigitalAlias | null> => {
    const { data, error } = await supabase
      .from('digital_products')
      .select('*') //grab every single column available
      .eq('slug', slug)// If two products accidentally had the same slug, the database wouldn't know which one to send to the Frontend. Setting it to Unique in the dashboard prevents this error before it even happens.
      .single(); // Tells Supabase we only expect one row

    if (error) {
      console.error("Supabase Error:", error.message);
      return null;
    }
    return data;
  },
  

  // Fetch all physical products for the tab view
  getAllPhysicalProducts: async (): Promise<GadgetsAndThingsProductsAlias[]> => {
    const { data, error } = await supabase
      .from('physical_products')
      .select('*')
      .order('id', { ascending: true });

    if (error) throw new Error(error.message);
    return data || [];
  },

  // Fetch one specific physical product by slug
  getPhysicalProductBySlug: async (slug: string): Promise<GadgetsAndThingsProductsAlias | null> => {
    const { data, error } = await supabase
      .from('physical_products')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error) {
      console.error("Supabase Error (Physical):", error.message);
      return null;
    }
    return data;
  },

  // Fetch all Fund It projects
  getFundItProjects: async () => {
    const { data, error } = await supabase
      .from('fund_it_projects')
      .select('*')
      .order('id', { ascending: true });

    if (error) throw new Error(error.message);
    return data || [];
  },

  // Fetch a specific Fund It project
getFundItProjectBySlug: async (slug: string): Promise<GadgetsAndThingsFundItAlias | null> => {
  const { data, error } = await supabase
    .from('fund_it_projects')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error("Supabase Error (FundIt):", error.message);
    return null;
  }
  return data;
},

  // Fetch all External Links
  // getExternalLinks: async () => {
  getExternalLinks: async (): Promise<GadgetsAndThingsExternalLinksAlias[]> => {
    const { data, error } = await supabase
      .from('external_links')
      .select('*')
      .order('id', { ascending: true });

    if (error) throw new Error(error.message);
    return data as GadgetsAndThingsExternalLinksAlias[] || [];
  }
};

// };


// Because you already updated your DigitalDetails.tsx to use TanStack Query and the ProductService, you don't have to touch your UI components at all!

// React Query calls ProductService.getProductBySlug(slug).

// ProductService now reaches out to the internet (Supabase) instead of your local file.

// The UI sees the isLoading state while waiting for the internet, then automatically renders the data when it arrives.