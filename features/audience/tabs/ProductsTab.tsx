'use client'

import React from 'react'
import { useQuery } from "@tanstack/react-query"
// import { ProductService } from "../../services/productService"
import { ProductService } from '../services/productService'
import { type GadgetsAndThingsProductsAlias } from '../../../types/audience-types/index'
import ProductsCard from '../cards/products/ProductsCard'

interface ProductsTabProps {
  initialPhysicalProductsData: GadgetsAndThingsProductsAlias[];
}

//   function ProductsTab() {

//       // interface KeySpecifications {
//       //   // key is a string (processor, display, memory...) 
//       //   // value can be a string or an array of strings. this makes sure colorOptions isn't left
//       //   [key: string]: string | string[];
//       // }

//       // interface GadgetsAndThingsProductsAlias {
//       //   id: number;
//       //   slug: string;
//       //   title: string;
//       //   image: string;
//       //   price?: number;
//       //   description: string;
//       //   // keySpecifications: { [key: string]: string}[];
//       //   keySpecifications: KeySpecifications[];
//       //   safetyTips: string;
//       //   dateReleased: string; //might change this to Date type i think
//       //   displayName: string;
//       // }

//     return (
//       <div>
//       {/* products display */}
//       <div className="grid grid-cols-2 gap-3 px-4">
//         {(gadgetsAndThingsProducts as GadgetsAndThingsProductsAlias[]).map(p => (
//             <ProductsCard 
//                 key={p.id}
//                 id={p.id}
//                 slug={p.slug}
//                 title={p.title}
//                 // subtitle={p.subtitle || ""}
//                 images={p.images}
//                 price={p.price ?? 0}
//                 description={p.description}
//                 keySpecifications={p.keySpecifications}
//                 safetyTips={p.safetyTips}
//                 dateReleased={p.dateReleased}
//                 displayName={p.displayName}

                
//                 // passing the alias as a prop
//                 // GadgetsAndThingsProductsAlias={GadgetsAndThingsProductsAlias}
//                 // btnText={p.btnText}
//                 // action={p.action}
//             />
//         ))}
//       </div>
//       </div>
//     )
//   }

//   export default ProductsTab

function ProductsTab({ initialPhysicalProductsData } : ProductsTabProps) {
  //fetch from supabase instead of static data
  const { data: physicalProducts, isLoading, error } = useQuery({
    queryKey: ['physical-products'],
    queryFn: ProductService.getAllPhysicalProducts,
    initialData: initialPhysicalProductsData, 
  });

  // prevent UI from jumping when loading state
  // if (isLoading) {
  //   return <div className="grid grid-cols-2 gap-3 px-4 animate-pulse">
  //     {[...Array(4)].map((_, i) => (
  //       <div key={i} className="h-40 bg-gray-200 rounded-lg"></div>
  //     ))}
  //   </div>;
  // }

  if (isLoading) {
    return (
      <div className="space-y-4 px-4">
        <p className="text-center text-sm text-gray-400 animate-pulse">Fetching inventory...</p>
        <div className="grid grid-cols-2 gap-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-48 w-full bg-gray-100 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  
  
  // if (isLoading) return <div className="p-10 animate-pulse text-center">Loading Products...</div>;
  if (error) return <div className="text-center text-red-500">Failed to load products.</div>;

  return (
    <div>
      {/* products display */}
      <div className="grid grid-cols-2 gap-3 px-4">
        {physicalProducts?.map(p => (
          <ProductsCard 
            key={p.id}
            {...p} // spread all props directly from Supabase object
          />
        ))}
      </div>
    </div>
  )
}

export default ProductsTab