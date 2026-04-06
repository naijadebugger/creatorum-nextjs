import React from 'react'
// import { motion, useScroll } from "motion/react"
import { StaticImageData } from 'next/image';

interface FeatureProps {
  title: string;
  description: string;
  // imageSrc: string | StaticImageData,
  imageSrc?: string;
  imageAlt: string;
}

// export default function AnimatedFeatureCard({ children } : { children: React.ReactNode}) {
export default function AnimatedFeatureCard({ title, description, imageSrc, imageAlt }: FeatureProps) {
  return (
    <div className={`${title === 'Monetization without friction' && 'relative' }`}>
      <div 
        className={`flex ${title === "Built in Monetization" && 'flex-row-reverse'} bg-[#1A4C3A] text-[#FFFFFF] rounded-3xl px-4 py-10`}
      >
        {/* {children} */}
        <div className='space-y-2'>
            <p className='text-lg font-semibold'>{title}</p>
            <p className='font-normal'>{description}</p>
        </div>
        {/* <img src={imageSrc} alt="" /> */}
        
      </div>    

    {/*  the div glow should appear to only "Monetization without friction" */}
    {title === 'Monetization without friction' && (
      <div className='rounded-full absolute top-0 left-0 w-30 h-30 bg-white/90 z-0 blur-[80px] pointer-events-none' />
    )}      
    </div>
  )
}
