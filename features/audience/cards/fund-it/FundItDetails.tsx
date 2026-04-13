'use client'

// import { useParams } from 'react-router-dom'
import { useParams } from 'next/navigation';
// import { gadgetsAndThingsFundIt } from '../../../../../data/audience/gadgets-and-things';
// import { gadgetsAndThingsDigital, gadgetsAndThingsFundIt } from '../../../../../data/audience/gadgets-and-things';
// import { gadgetsAndThingsFundIt } from '@/features/audience/data/gadgets-and-things';
// import { type GadgetsAndThingsFundItAlias } from '../../../../types/audience-types/fundIt.types';
import { type GadgetsAndThingsFundItAlias } from '@/types/audience-types/fundIt.types';
// import Header from '../../../../components/ui/AppHeader'
import { useState } from 'react';
// import Button from '../../../../components/ui/audience/Button';
import Button from '@/components/ui/audience/Button';
// import FundItCard from './FundItCard';
import FundItCard from '@/features/audience/cards/fund-it/FundItCard';
// import QuantitySelector from '../../../../components/ui/audience/QuantitySelector';
import QuantitySelector from '@/components/ui/audience/QuantitySelector';
import { useQuery } from '@tanstack/react-query';
import { ProductService } from '../../services/productService';
import Image from 'next/image';

function FundItDetails() {
let params = useParams();
const slug = params?.slug as string;

// const { data: projects, isLoading, error } = useQuery({
const { data: project, isLoading, error } = useQuery({
  queryKey: ['fund-it-projects'],
  // queryFn: ProductService.getFundItProjects,
  queryFn: () => ProductService.getFundItProjectBySlug(slug),
  enabled: !!slug,
});

// fetch others for the "More From Creator" section
  // const { data: allProjects } = useQuery({
  //   queryKey: ['fund-it-projects'],
  //   queryFn: ProductService.getFundItProjects,
  // });

  const { data: allProjects } = useQuery({
  queryKey: ['fund-it-projects-list'], // Changed to unique key
  queryFn: ProductService.getFundItProjects,
});
  console.log("allProjects", allProjects)

// let productDetails = (gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).find(item => item.slug === params.slug);
// console.log("FundItDetails", productDetails)

const [donationAmount, setDonationAmount] = useState(1000);

// connect with backend to verify if user donated
// const  = cart.some(item => item.productDetails?.slug === productDetails?.slug);
const [hasDonated, setHasDonated] = useState<boolean>(false);

// const handleIncreaseQtn = () => {
//   if(hasDonated) return console.log("user has already donated");
//   setDonationAmount((prev) => prev + 1)
// };

// const handleDecreaseQtn = () => {
//   // if(donationAmount > 1 && !hasDonated){
//   if (hasDonated) return console.log("user has already donated");
//     setDonationAmount(prev => prev - 1);
// }


// };
// const handleIncreaseQtn = () => setDonationAmount((prev) => prev + 1);
// const handleDecreaseQtn = () => setDonationAmount((prev) => prev - 1);

//   const formatAmount = (price?: number) => {
//   if (price === undefined) return "Price on Request";
//   return `NGN ${price.toLocaleString()}.00`;
// }

const handleIncreaseQtn = () => !hasDonated && setDonationAmount(prev => prev + 1000); // usually donations go up by larger increments
const handleDecreaseQtn = () => !hasDonated && donationAmount > 1000 && setDonationAmount(prev => prev - 1000);

const handleDonate = () => [

]

const customBtnStyling = 'w-full !bg-red-50'

if (isLoading) return <div className="p-4 animate-pulse">Loading Product...</div>;
if (error || !project) return <div className="p-4">Product not found.</div>;


return (
  <div className='p-4 space-y-5'>
    {/* <img src={productDetails?.image} alt={productDetails?.title} className='w-100 h-50 objectcover rounded-2xl '/> */}
    <Image 
      src={project?.image}
      alt={project?.title}
      className='w-100 h-50 rounded-2xl '
      width={100}
      height={50}
    />
    
    <section>
    {/* <p>{productDetails?.title}</p> */}
    <p>{project.title}</p>

    {/* <p>{productDetails?.subtitle}</p> */}
    <p>{project.subtitle}</p>
    </section>
  
  {/* 
    <section className='flex gap-x-4 mt-3 items-center justify-between px-3 w-full'>
      <button onClick={handleDecreaseQtn} className='bg-[#F2F2F2] w-10 p-2 rounded-full'>-</button>
      <p>{formatAmount(donationAmount)}</p>
      <button onClick={handleIncreaseQtn} className='bg-[#F2F2F2] w-10 p-2 rounded-full'>+</button>
    </section> */}

    <QuantitySelector
      price={donationAmount}
      onIncrease={handleIncreaseQtn}
      onDecrease={handleDecreaseQtn}
      isDisabled={hasDonated}
      variant='price'
      // isReadOnly 

    />

  {/* <Button btnTitle={productDetails?.btnText} buttonFn={handleDonate} /> */}
    <Button 
      // btnTitle={productDetails?.btnText || ''} 
      btnTitle={project.btnText || ''}
      buttonFn={handleDonate}
      customBtnStyling={customBtnStyling}
        
    />

    <section>
      <p className='font-bold'>More From This Creator</p>
      <div className=''>
      {/* {(gadgetsAndThingsFundIt as GadgetsAndThingsFundItAlias[]).filter(item => item.slug !== params.slug).map(d => 
        // <div key={d.slug} className='my-3 w-full'>
        //   <img src={d.image} alt={d.title} className='w-100'/>
        //   <p>{d.title}</p>
        // </div>
        <FundItCard 
          key={d.id}
            id={d.id}
            slug={d.slug}
            title={d.title}
            subtitle={d.subtitle || ""}
            image={d.image}
            btnText={d.btnText}
            action={d.action}
        />
      )} */}
      {allProjects?.filter(item => item.slug !== slug).map(d => (
        
        <FundItCard 
              key={d.id}
              {...d}
              btnText={d.btn_text}
              subtitle={d.subtitle || ""}
            />
      ))}
      {/* {(allProjects || []).filter(item => item.slug !== slug).map(d => ( */}
      {/* {Array.isArray(allProjects) && allProjects
      .filter(item => item.slug !== slug)
      .map(d => (
            <FundItCard 
              key={d.id}
              {...d}
              btnText={d.btn_text}
              subtitle={d.subtitle || ""}
            />
          ))} */}
      </div>
    </section>

        

    {/* {gadgetsAndThingsFundIt.filter(item => item.slug !== params)} */}
  </div>
)
}

export default FundItDetails