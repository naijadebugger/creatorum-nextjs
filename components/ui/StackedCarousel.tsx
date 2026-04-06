import React, { useState, useEffect } from 'react';

import StackedCarouselImage1 from '../../assets/stacked-carousel/image1.jpeg'
import StackedCarouselImage2 from '../../assets/stacked-carousel/image2.jpeg'
import StackedCarouselImage3 from '../../assets/stacked-carousel/image3.jpeg'
import StackedCarouselImage4 from '../../assets/stacked-carousel/image4.jpeg'

const items = [
  { id: 1, img: 'assets/stacked-carousel/image1.jpeg', label: '#' },
  { id: 2, img: 'assets/stacked-carousel/image2.jpeg', label: '#' },
  { id: 3, img: 'assets/stacked-carousel/image3.jpeg', label: '#' },
  { id: 4, img: 'assets/stacked-carousel/image4.jpeg', label: '#' },
];

export default function StackedCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % items.length);
    }, 2500); // Change every 2.5seconds

    return () => clearInterval(interval);
  }, []); // Empty dependency array = runs once on mount

  return (
    <div className="flex flex-col items-center rounded-3xl w-80">
      <div className="relative h-100 w-full h- flex items-center justify-center overflow-hidden">
        {items.map((item, i) => {
          const offset = i - index;
          const isActive = i === index;

          // Calculate circular offset for smooth infinite rotation
          let adjustedOffset = offset;
          if (offset > items.length / 2) {
            adjustedOffset = offset - items.length;
          } else if (offset < -items.length / 2) {
            adjustedOffset = offset + items.length;
          }

          return (
            <div
              key={item.id}
              className={`
                absolute transition-all duration-500 ease-in-out
                rounded-xl shadow-xl flex items-center justify-center
                ${isActive ? 'z-30  w-80 h-80' : 'z-10 w-44 h-44 opacity-60'}
              `}
              style={{
                transform: `translateX(${adjustedOffset * 200}px) scale(${isActive ? 1 : 0.8})`,
              }}
            >
              <img src={item.img} className=" size-full l object-contain" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// import React, { useState, useEffect } from 'react';

// import StackedCarouselImage1 from '../../assets/stacked-carousel/image1.png'
// import StackedCarouselImage2 from '../../assets/stacked-carousel/image2.png'
// import StackedCarouselImage3 from '../../assets/stacked-carousel/image3.png'
// import StackedCarouselImage4 from '../../assets/stacked-carousel/image4.png'

// const items = [
//   { id: 1, img: StackedCarouselImage1, label: '#' },
//   { id: 2, img: StackedCarouselImage2, label: '#' },
//   { id: 3, img: StackedCarouselImage3, label: '#' },
//   { id: 4, img: StackedCarouselImage4, label: '#' }, // Fixed duplicate id
// ];

// export default function StackedCarousel() {
//   const [index, setIndex] = useState(1);
//   const [isAutoPlaying, setIsAutoPlaying] = useState(true);

//   useEffect(() => {
//     let intervalId;
    
//     if (isAutoPlaying) {
//       intervalId = setInterval(() => {
//         setIndex((prevIndex) => (prevIndex + 1) % items.length);
//       }, 3000); // Change slide every 3 seconds
//     }

//     // Cleanup interval on unmount or when autoplay stops
//     return () => clearInterval(intervalId);
//   }, [isAutoPlaying]); // Re-run effect when isAutoPlaying changes

//   // Optional: Pause autoplay on hover
//   const handleMouseEnter = () => setIsAutoPlaying(false);
//   const handleMouseLeave = () => setIsAutoPlaying(true);

//   return (
//     <div 
//       className="flex flex-col items-center bg-black p-8 rounded-3xl w-80"
//       onMouseEnter={handleMouseEnter}
//       onMouseLeave={handleMouseLeave}
//     >
//       <div className="relative h-100 w-full flex items-center justify-center overflow-hidden">
//         {items.map((item, i) => {
//           const offset = i - index;
//           const isActive = i === index;

//           // Calculate circular offset for infinite feel
//           let adjustedOffset = offset;
//           if (offset > items.length / 2) {
//             adjustedOffset = offset - items.length;
//           } else if (offset < -items.length / 2) {
//             adjustedOffset = offset + items.length;
//           }

//           return (
//             <div
//               key={item.id}
//               onClick={() => {
//                 setIndex(i);
//                 setIsAutoPlaying(false); // Optional: pause autoplay on manual click
//                 // Optional: resume autoplay after 5 seconds of inactivity
//                 setTimeout(() => setIsAutoPlaying(true), 5000);
//               }}
//               className={`
//                 absolute transition-all duration-500 ease-in-out cursor-pointer
//                 rounded-xl shadow-xl flex items-center justify-center
//                 ${isActive ? 'z-30 w-32 h-32' : 'z-10 w-24 h-24 opacity-60'}
//               `}
//               style={{
//                 transform: `translateX(${adjustedOffset * 100}px) scale(${isActive ? 1 : 0.8})`,
//               }}
//             >
//               <img src={item.img} className="p-4 object-contain" alt={item.label} />
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// import React, { useState } from 'react';

// import StackedCarouselImage1 from '../../assets/stacked-carousel/image1.png'
// import StackedCarouselImage2 from '../../assets/stacked-carousel/image2.png'
// import StackedCarouselImage3 from '../../assets/stacked-carousel/image3.png'
// import StackedCarouselImage4 from '../../assets/stacked-carousel/image4.png'
// const items = [
//   { id: 1, img: StackedCarouselImage1 , label: '#' },
//   { id: 2, img: StackedCarouselImage2, label: '#' },
//   { id: 3, img: StackedCarouselImage3, label: '#' },
//   { id: 3, img: StackedCarouselImage4, label: '#' },
// ];

// export default function StackedCarousel() {
//   const [index, setIndex] = useState(1); // start with the middle item focused

//   return (
//     <div className="flex flex-col items-center bg-black p-8 rounded-3xl w-80">
//       <div className="relative h-100 w-full flex items-center justify-center overflow-hidden">
//         {items.map((item, i) => {
//           // calculate how far this item is from the center
//           const offset = i - index;
//           const isActive = i === index;

//           return (
//             <div
//               key={item.id}
//               onClick={() => setIndex(i)}
//               className={`
//                 absolute transition-all duration-500 ease-in-out cursor-pointer
//                  rounded-xl shadow-xl flex items-center justify-center
//                 ${isActive ? 'z-30 w-32 h-32' : 'z-10 w-24 h-24 opacity-60'}
//               `}
//               style={{
//                 transform: `translateX(${offset * 100}px) scale(${isActive ? 1 : 0.8})`,
//               }}
//             >
//               <img src={item.img} className="p-4 object-contain" alt={item.label} />
              
//               {/* The Blue Checkmark Overlay */}
//               {/* {isActive && (
//                 <div className="absolute inset-0 bg-white/20 flex items-center justify-center">
//                    <div className="bg-blue-500 rounded-full p-1">
//                       <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
//                       </svg>
//                    </div>
//                 </div>
//               )} */}
//             </div>
//           );
//         })}
//       </div>

//       {/* <div className="text-center mt-6 text-white">
//         <h3 className="text-lg font-semibold leading-tight">Spend a few minutes researching</h3>
//         <p className="text-gray-400 text-sm mt-2 px-4">
//           Have ChatGPT dig deep to find products that fit your needs...
//         </p>
//         <button className="mt-6 w-full bg-white text-black font-bold py-3 rounded-full hover:bg-gray-200 transition">
//           Get started
//         </button>
//       </div> */}
//     </div>
//   );
// }