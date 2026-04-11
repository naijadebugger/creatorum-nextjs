'use client'

import { useState } from 'react'
import { useParams } from "next/navigation";
// import { gadgetsAndThingsProducts } from '@/features/audience/data/gadgets-and-things';
import { ProductService } from '../../services/productService';

import ShareModal from '@/components/modals/ShareModal';
import QuantitySelector from '@/components/ui/audience/QuantitySelector';
import { useCartStore } from '@/store/audience/useCartStore';
import ShareButton from '@/components/ui/audience/ShareButton';
import { useQuery } from "@tanstack/react-query";

function ProductsDetails() {
  let params = useParams()  
  // const slug = params.slug;
  const slug = params?.slug as string; 

  // fetch from supabase instead of local data 
  const { data: productDetails, isLoading, error } = useQuery({
    queryKey: ['physical-product', slug],
    queryFn: () => ProductService.getPhysicalProductBySlug(slug),
    enabled: !!slug, // Only run the query if slug actually exists
  });

  // let productDetails = gadgetsAndThingsProducts.find(item => item.slug === params.slug);
  // console.log(productDetails)

  const cart = useCartStore((state) => state.cart);
  const addToCart = useCartStore((state) => state.addToCart);


  const [productTotal, setProductTotal] = useState(1);
  const [outfitSize, setOutfitSize] = useState("M"); 
  const [outfitColor, setOutfitColor] = useState("Space Gray");
  const [isShareModalActive, setIsShareModalActive] = useState<boolean>(false);

  // 2. LOADING & ERROR STATES
  if (isLoading) return <div className="p-10 animate-pulse text-center">Loading Gadget...</div>;
  if (error || !productDetails) return <div className="p-10 text-center text-red-500">Product not found.</div>;

  const isCurrProductAddedToCart = cart.some(item => item.productDetails?.slug === productDetails?.slug); // check if item is in cart

  const cardBtnStyling = 'px-8 bg-gradient-to-r from-[#2d8a64] to-[#4ade80] text-white font-semibold py-1.5 px-10 rounded-full shadow-lg shadow-emerald-200/50 hover:opacity-90 transition-opacity text-nowrap';

  const formatPrice = (price?: number) => {
    if (price === undefined) return "Price on Request";
    return `NGN ${price.toLocaleString()}.00`;
  };


  const handleAddToCart = () => {
    if (!productDetails) return;

    addToCart({
      newProductDetails: productDetails,
      newProductTotal: productTotal,
      newProductSize: outfitSize,
      newProductColor: outfitColor,
      newCurrProduct: productDetails,
      discountAmount: 0,
      productPrice: productDetails.price ?? 0,
    });
  }



  // const { cart } = useCart();
  // const { isAddedToCart, setIsAddedToCart, cart, setCart, cartTotal, setCartTotal,addToCart } = useCart();
  // const { isAddedToCart, setIsAddedToCart, cart, setCart, cartTotal, setCartTotal, addToCart, removeFromCart} = useCart();

  

  // let isCurrProductAddedToCart = false;
  // for (let i = 0; i < cart.length; i++) {
  //   // if(cart[i].productDetails.slug === productDetails!.slug){
  //   if(productDetails !== undefined && cart[i]?.productDetails.slug === productDetails.slug){ // handles if productDetails is undefined
  //       // isCurrProductAddedToCart = cart[i]?.productAddedToCart ;
  //       // if(cart[i]?.productAddedToCart !== undefined){
  //       //   isCurrProductAddedToCart = cart[i]?.productAddedToCart ;
  //       // }

  //             // This will always be true or false. No undefined allowed.
  //     const isCurrProductAddedToCart: boolean = cart.some(
  //         (item) => item.productDetails?.slug === productDetails?.slug
  //     );
  //   }
  // }


  const handleIncreaseQtn = () => {
    if(isCurrProductAddedToCart) return;
    setProductTotal((prev) => prev + 1)
  };

  const handleDecreaseQtn = () => {
    if(productTotal > 1 && !isCurrProductAddedToCart){
      setProductTotal(prev => prev - 1);
    }
  };


  return (
    <div className='relative p-4 space-y-1'>
      <div className='space-x-3'>
        <div className=' space-y-6'>
          {/* <section className='flex y-3'>
            {productDetails?.images.map(image => 
          <div key={image} className='flex w-full'>
              <img 
                src={image}
                alt={productDetails?.title}
                // className='size-full'
                className='w-full h-60'
              />
            </div>
          )}
          </section> */}

          {/* 3. DYNAMIC RENDERING FROM SUPABASE DATA */}
      <section className='flex y-3'>
        {/* Handle both array and single string images */}
        {Array.isArray(productDetails.images) ? (
          productDetails.images.map(image => (
            <div key={image} className='flex w-full'>
              <img src={image} alt={productDetails.title} className='w-full h-60 object-cover' />
            </div>
          ))
        ) : (
          <img src={productDetails.images} alt={productDetails.title} className='w-full h-60 object-cover' />
        )}
      </section>

          <p>{productDetails?.displayName}</p>
          {/* i have a get the dateReleased */}
          <p>4 months ago</p>

        <div className='flex items-center space-x-5'>

          <QuantitySelector 
            variant='quantity'
            quantity={productTotal}
            onIncrease={handleIncreaseQtn}
            onDecrease={handleDecreaseQtn}
            isDisabled={isCurrProductAddedToCart}
            minQtn={1}
            price={productDetails?.price} 
        />
        
          <ShareButton />
        </div>
                        
{/* frnirnfirfkj */}

          <p className='font-bold text-3xl'>{formatPrice(productDetails?.price)}</p>
          <section className='space-y-0.5'>
            <p className='text-[#1F7F5C]'>Description</p>
            <p>{productDetails?.description}</p>
          </section>

        {/* <section className='space-y-0.5'>
              <p className='text-[#1F7F5C]'>Key Specifications</p>
              {productDetails?.keySpecifications && (
                <div className='text-nowrap'>
                  <p>Processor: {productDetails.keySpecifications.processor}</p>
                  <p>Display: {productDetails.keySpecifications.display}</p>
                  <p>Memory: {productDetails.keySpecifications.memory}</p>
                  <p>Storage: {productDetails.keySpecifications.storage}</p>
                  <p>Battery: {productDetails.keySpecifications.battery}</p>
                  <p>Camera: {productDetails.keySpecifications.camera}</p>
                  <p>Weight: {productDetails.keySpecifications.weight}</p>
                  <p>Color Options: {
                    Array.isArray(productDetails.keySpecifications.colorOptions) 
                      ? productDetails.keySpecifications.colorOptions.join(', ') 
                      : productDetails.keySpecifications.colorOptions
                  }
                </p>
                </div>
              )}
          </section> */}

          <section className='space-y-0.5'>
  <p className='text-[#1F7F5C] font-semibold'>Key Specifications</p>
  {productDetails?.keySpecifications && (
    <div className='bg-gray-50 p-3 rounded-xl space-y-1'>
      {Object.entries(productDetails.keySpecifications).map(([key, value]) => (
        <p key={key} className="text-sm">
          <span className="capitalize font-medium">{key}:</span> {
            Array.isArray(value) ? value.join(', ') : String(value)
          }
        </p>
      ))}
    </div>
  )}
</section>
          
          <section className='space-y-0.5'>
            <p className='text-[#1F7F5C]'>Safety Tips</p>
            <p>{productDetails?.safetyTips}</p>
          </section>

          <section className='space-x-2'>
            {isCurrProductAddedToCart ? (
            <button 
              className="bg-gray-300 text-white py-2 rounded-full px-10 cursor-pointer" 
              disabled
            >
              Already in Cart
            </button>
          ) : (
          <button 
            className=" border-green-500 border px-10 py-2 rounded-full cursor-pointer" 
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        )}

        {/* <button className='bg-green-500  px-10 py-2 rounded-full cursor-pointer'>Buy Now</button> */}
        <button className={cardBtnStyling}>Buy Now</button>
          </section>
      
      {/* <ShareModal
        // isOpen={isShareModalActive} 
        // onClose={() => setIsShareModalActive(false)} 
        productImage={productDetails?.images[0] || ''}
        productTitle={productDetails?.title || ''}
        // productSubtitle={`${productDetails?.}  ${productDetails?.price}`}
        // url={productDetails.url || ''}
        url={typeof window !== 'undefined' ? window.location.href : ''}
        
      /> */}


            <ShareModal
        productImage={Array.isArray(productDetails?.images) ? productDetails.images[0] : (productDetails?.images || '')}
        productTitle={productDetails?.title || ''}
        url={typeof window !== 'undefined' ? window.location.href : ''}
      />

      </div>
      </div>
    </div>
  )
}


// }
export default ProductsDetails

 