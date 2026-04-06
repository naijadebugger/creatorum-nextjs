  import React from 'react'
  import { gadgetsAndThingsProducts } from '../../../../data/audience-view/gadgets-and-things'
  import {type GadgetsAndThingsProductsAlias } from '../../../types/audience-view-types/index'
  import ProductsCard from '../cards/products/ProductsCard'
  // import { type GadgetsAndThingsProductsAlias } from '../../types/products.types'

  // console.log("gadgetsAndThingsProducts", gadgetsAndThingsProducts);

  interface ProductsTabProps {
    activeTab: string;
}

  function ProductsTab() {

      // interface KeySpecifications {
      //   // key is a string (processor, display, memory...) 
      //   // value can be a string or an array of strings. this makes sure colorOptions isn't left
      //   [key: string]: string | string[];
      // }

      // interface GadgetsAndThingsProductsAlias {
      //   id: number;
      //   slug: string;
      //   title: string;
      //   image: string;
      //   price?: number;
      //   description: string;
      //   // keySpecifications: { [key: string]: string}[];
      //   keySpecifications: KeySpecifications[];
      //   safetyTips: string;
      //   dateReleased: string; //might change this to Date type i think
      //   displayName: string;
      // }

    return (
      <div>
      {/* products display */}
      <div className="grid grid-cols-2 gap-3 px-4">
        {(gadgetsAndThingsProducts as GadgetsAndThingsProductsAlias[]).map(p => (
            <ProductsCard 
                key={p.id}
                id={p.id}
                slug={p.slug}
                title={p.title}
                // subtitle={p.subtitle || ""}
                images={p.images}
                price={p.price ?? 0}
                description={p.description}
                keySpecifications={p.keySpecifications}
                safetyTips={p.safetyTips}
                dateReleased={p.dateReleased}
                displayName={p.displayName}

                
                // passing the alias as a prop
                // GadgetsAndThingsProductsAlias={GadgetsAndThingsProductsAlias}
                // btnText={p.btnText}
                // action={p.action}
            />
        ))}
      </div>
      </div>
    )
  }

  export default ProductsTab