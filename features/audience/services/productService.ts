// Data Service (The Buffer)
// Instead of importing gadgetsAndThingsDigital directly into components, I created this service file. 
// This is where I'll plug in" the real backend later.
import { gadgetsAndThingsDigital } from "../data/gadgets-and-things";
import { GadgetsAndThingsDigitalAlias } from "@/types/audience-types";
import { supabase } from "@/lib/supabaseClient";

export const ProductService = {
  // Now: Returns local data
  // Later: fetch('https://api.creatorum.com/products')
//   getAllProducts: async (): Promise<GadgetsAndThingsDigitalAlias[]> => {
//     return gadgetsAndThingsDigital;
//   },

// Fetch ALL digital products for the tab view
  getAllProducts: async (): Promise<GadgetsAndThingsDigitalAlias[]> => {
    const { data, error } = await supabase
    .from('digital_products') // this must match Supabase table name
    .select('*');

    if (error) throw new Error(error.message);
    return data || [];
  },

//   getProductBySlug: async (slug: string): Promise<GadgetsAndThingsDigitalAlias | undefined> => {
//     return gadgetsAndThingsDigital.find(p => p.slug === slug);
//   }

// Fetch ONE specific product by slug for the details page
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
  }
};


// Because you already updated your DigitalDetails.tsx to use TanStack Query and the ProductService, you don't have to touch your UI components at all!

// React Query calls ProductService.getProductBySlug(slug).

// ProductService now reaches out to the internet (Supabase) instead of your local file.

// The UI sees the isLoading state while waiting for the internet, then automatically renders the data when it arrives.