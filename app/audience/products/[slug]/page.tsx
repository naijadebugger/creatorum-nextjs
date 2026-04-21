// // import ProductsDetails from "../../features/audience/cards/products/ProductsDetails.js"
// import ProductsDetails from "@/features/audience/cards/products/ProductsDetails";

// export default function(){
//     return <ProductsDetails />
// }

import ProductsDetails from "@/features/audience/cards/products/ProductsDetails";
import { supabase } from "@/lib/supabaseClient";

//  Tells Next.js which slugs exist so it can pre-render them (The "Static" part)
export async function generateStaticParams() {
  const { data: products } = await supabase
    .from('physical_products')
    .select('slug');

  return products?.map((product) => ({
    slug: product.slug,
  })) || [];
}

//  Accept the 'params' prop from Next.js
export default async function Page({ params }: { params: { slug: string } }) {
  const { slug } = params;

  return (
    <main>
      {/* Pass the slug to your component so it can fetch the right data */}
      <ProductsDetails slug={slug} />
    </main>
  );
}