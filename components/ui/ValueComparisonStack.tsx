import React, { useState, useEffect } from 'react';

const valueComparisonStack = [
  {
    id: 1,
    title: "Creator Revenue Stack",
    accent: "border-blue-500",
    items: [
      { name: "Creator Storefront", replaces: "Link-in-bio tools + digital products" },
      { name: "Product Reselling Marketplace", replaces: "Affiliate platforms" },
      { name: "Audience Intelligence Engine", replaces: "Native social analytics" },
      { name: "Automated Brand Matching", replaces: "Manual outreach" },
      { name: "Unified Income Dashboard", replaces: "Spreadsheets" }
    ],
  },
  {
    id: 2,
    title: "Brand & DTC Growth Stack",
    accent: "border-emerald-500",
    items: [
      { name: "Creator Distribution Network", replaces: "Heavy paid ads" },
      { name: "Product Discovery Engine", replaces: "Influencer agencies" },
      { name: "Precision Creator Targeting", replaces: "Manual sourcing" },
      { name: "Campaign Performance Tracking", replaces: "Disconnected dashboards" },
      { name: "Revenue-Based Promotion Model", replaces: "Paying upfront" }
    ]
  },
  {
    id: 3,
    title: "Product Owners & Sellers Stack",
    accent: "border-indigo-500",
    items: [
      { name: "Product Listing Marketplace", replaces: "Building ecommerce sites" },
      { name: "Creator-Powered Sales Channels", replaces: "Selling alone" },
      { name: "Order & Delivery Tracking", replaces: "Manual coordination" },
      { name: "Trust & Escrow Protection", replaces: "Payment risk" },
      { name: "Regional Distribution Control", replaces: "Logistics confusion" }
    ]
  }
];

export default function RotatingValueStack() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % valueComparisonStack.length);
    }, 3500); // 3.5s for readability
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto  rounded-2xl">
      <div className="relative h-[450px] w-full flex items-center justify-center overflow-hidden">
        {valueComparisonStack.map((stack, i) => {
          const offset = i - index;
          const isActive = i === index;

          // Circular offset for infinite rotation
          let adjustedOffset = offset;
          if (offset > valueComparisonStack.length / 2) {
            adjustedOffset = offset - valueComparisonStack.length;
          } else if (offset < -valueComparisonStack.length / 2) {
            adjustedOffset = offset + valueComparisonStack.length;
          }

          return (
            <div
              key={stack.id}
              className={`
                absolute transition-all duration-700 ease-in-out
                bg-white border-t-4 p-8 rounded-4xl
                flex flex-col text-left
                ${stack.accent}
                ${isActive ? 'z-30 opacity-100' : 'z-10 opacity-40'}
              `}
              style={{
                width: isActive ? '350px' : '320px',
                height: isActive ? '420px' : '420px',
                transform: `translateX(${adjustedOffset * 420}px) scale(${isActive ? 1 : 0.85})`,
              }}
            >
              <h2 className="text-xl font-black text-slate-500 mb-6 leading-tight">
                {stack.title}
              </h2>

              <div className="space-y-5">
                {stack.items.map((item, idx) => (
                  <div key={idx} className="group">
                    <p className="font-bold text-slate-600 text-base group-hover:text-blue-600 transition-colors">
                      {item.name}
                    </p>
                    <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">
                      Replaces: {item.replaces}
                    </p>
                  </div>
                ))}
              </div>
              
              {/* {isActive && (
                <div className="mt-auto pt-4 text-xs font-bold text-blue-500 uppercase tracking-widest animate-pulse">
                  Creatorum Solution Active
                </div>
              )} */}
            </div>
          );
        })}
      </div>
    </div>
  );
}


// import React, { useState, useEffect } from 'react';

// // function ValueComparisonStack() {
// //     const valueItems = [
// //   { 
// //     title: "Course Builder", 
// //     replaces: "Kajabi", 
// //     value: 119, 
// //     icon: "🎓" 
// //   },
//   // ... more items
// // ];



// // import StackedCarouselImage1 from '../../assets/stacked-carousel/image1.jpeg'
// // import StackedCarouselImage2 from '../../assets/stacked-carousel/image2.jpeg'
// // import StackedCarouselImage3 from '../../assets/stacked-carousel/image3.jpeg'
// // import StackedCarouselImage4 from '../../assets/stacked-carousel/image4.jpeg'

// // const items = [
// //   { id: 1, img: StackedCarouselImage1, label: '#' },
// //   { id: 2, img: StackedCarouselImage2, label: '#' },
// //   { id: 3, img: StackedCarouselImage3, label: '#' },
// //   { id: 4, img: StackedCarouselImage4, label: '#' },
// // ];

// const valueComparisonStack = [
//     {
//         id:0,
//         title: "Creator Revenue Stack",
//         texts: [
//         "Creator Storefront", "Product Reselling Marketplace", "Audience Intelligence Engine", "Automated Brand Matching", "Unified Income Dashboard"
//         ],
//     },
//     {
//         id: 1,
//         title: "Creator Revenue Stack",
//         texts: [
//         "Creator Distribution Network", "Product Discovery Engine", "Precision Creator Targeting", "Campaign Performance Tracking", "Revenue-Based Promotion Model"
//     ]},
//     {
//         id: 2,
//         title: "Product Owners & Sellers Stack",
//         texts: [
//         "Product Listing Marketplace", "Creator-Powered Sales Channels", "Order & Delivery Tracking", "Trust & Escrow Protection", "Regional Distribution Control"
//     ]
//     }
    
//  ]

// export default function ValueComparisonStack() {
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//         // const valueComparisonStack = [
//     //   setIndex((prevIndex) => (prevIndex + 1) % items.length);
//     //   setIndex((prevIndex) => (prevIndex + 1) % items.length);
//     }, 2500); // Change every 2.5seconds

//     return () => clearInterval(interval);
// //   }, []); // Empty dependency array = runs once on mount
//   }, [valueComparisonStack]); // Empty dependency array = runs once on mount
// //   valueComparisonStack

//   return (
//     <div className="flex flex-col items-center rounded-3xl w-80">
//       <div className="relative h-100 w-full h- flex items-center justify-center overflow-hidden">
//         {valueComparisonStack?.map((stack, i) => {
//           const offset = i - index;
//           const isActive = i === index;

//           // Calculate circular offset for smooth infinite rotation
//           let adjustedOffset = offset;
//           if (offset > valueComparisonStack.length / 2) {
//             adjustedOffset = offset - valueComparisonStack.length;
//           } else if (offset < -valueComparisonStack.length / 2) {
//             adjustedOffset = offset + valueComparisonStack.length;
//           }

//           return (
//             <div
//               key={stack.id}
//               className={`
//                 absolute transition-all duration-500 ease-in-out
//                 rounded-xl shadow-xl flex items-center justify-center
//                 ${isActive ? 'z-30  w-80 h-80' : 'z-10 w-44 h-44 opacity-60'}
//               `}
//               style={{
//                 transform: `translateX(${adjustedOffset * 200}px) scale(${isActive ? 1 : 0.8})`,
//               }}
//             >
//               {/* <img src={item.img} className=" size-full l object-contain" /> */}
//               <div className='w-4'>
//                     {valueComparisonStack?.map(stack => 
//                         <div key={stack.id} className='bg-gray-200 m-2'>
//                             <p className='text-2xl'>{stack.title}</p>
//                             {/* <p>{stack.texts}</p> */}


//                         </div>
//                     )}
//                 </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

    // const : string[] = [
    //     "Creator Storefront", "Product Reselling Marketplace", "Audience Intelligence Engine", "Automated Brand Matching", "Unified Income Dashboard"
    // ];

    // const : string[] = [
    //     "Creator Distribution Network", "Product Discovery Engine", "Precision Creator Targeting", "Campaign Performance Tracking", "Revenue-Based Promotion Model"
    // ]

    // const productOwnersAndSellersStack: string[] = 



//   return (
  
//   )
// }

// export default ValueComparisonStack