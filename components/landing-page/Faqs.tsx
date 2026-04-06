import React, { useState, useEffect } from 'react';

function Faqs() {
  interface FaqsAlias {
    question: string;
    answer: string;
  }

  const [faqs, setFaqs] = useState<FaqsAlias[]>([]);
  const [activeFaqDropdown, setActiveFaqDropdown] = useState<FaqsAlias | null>(null);

  useEffect(() => {
    fetch("/faqs.json")
      .then((res) => res.json())
      .then((data) => setFaqs(data));
  }, []);

  const handleFaqDropdown = (faq: FaqsAlias) => {
    setActiveFaqDropdown(activeFaqDropdown?.question === faq.question ? null : faq);
  };

  return (
    <>
      <p className='font-bold text-2xl mb-4'>FAQ</p>

      <div className='space-y-2'>
        {faqs?.map((faq) => {
          // check if this specific FAQ is the active one
          const isOpen = activeFaqDropdown?.question === faq.question;

          return (
            <div key={faq.question} className='overflow-hidden transition-all duration-300'>
              <div className='space-y-3 py-4 px-5 rounded-sm bg-[#38E5A61A]'>
                <div className='flex justify-between items-center w-full'>
                  <p className='text-lg font-medium'>{faq.question}</p>

                  <button 
                    onClick={() => handleFaqDropdown(faq)}
                    className="focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <svg 
                      width="24" 
                      height="24" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      xmlns="http://www.w3.org/2000/svg"
                      // transition and conditional rotation 
                      className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    >
                      <path 
                        d="M6 9L12 15L18 9" 
                        stroke="#2C2C2C" 
                        strokeWidth="2.5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>

                {isOpen && (
                  <p className="mt-2 text-[#2C2C2C] animate-in fade-in slide-in-from-top-1 duration-200">
                    {faq.answer}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Faqs;



// import React from 'react'
// import {useState, useEffect} from 'react'

// function Faqs() {
//   interface FaqsAlias {
//     question: string,
//     answer: string
//   }
//   // const [faqs, setFaqs] = useState<FaqsAlias([]);
//   const [faqs, setFaqs] = useState<FaqsAlias[]>([]);
//   // FaqsAlias[]>([]);
//   // const [isFaqDropdownActive, setIsFaqDropdownActive] = useState(false);
//   // const [activeFaqDropdown, setActiveFaqDropdown] = useState(null);
//   // const [activeFaqDropdown, setActiveFaqDropdown] = useState<string | null>(null);
//   const [activeFaqDropdown, setActiveFaqDropdown] = useState<FaqsAlias | null>(null);



//   useEffect(() => {
//     fetch("/faqs.json")
//       .then((res) => res.json())
//       .then((data) => setFaqs(data));
//   }, []);

//   useEffect(() => {
//     // console.log("activeFaqDropdown:", activeFaqDropdown)
    
    
//   }, [activeFaqDropdown])
   
// // const handleFaqDropdown = (event , faq: FaqsAlias) => {
//     const handleFaqDropdown = (event: React.MouseEvent<HTMLButtonElement>, faq: FaqsAlias) => {
//     setActiveFaqDropdown(faq.question === activeFaqDropdown?.question ? null : faq);
// };


//   return (
//     <>
//       <p className='font-bold text-2xl'>FAQ</p>

//       <div className='space-y-2'>{faqs?.map(faq => 
//         <div key={faq.question} className=''>
//           <div className='space-y-3 py-4 px-5 rounded-sm bg-[#38E5A61A]'>

//             <div className='flex justify-between items-center w-full'>
//                 <p className='text-lg font-medium'>{faq.question}</p>

//                 <button onClick={(e) => handleFaqDropdown(e, faq)}>
//                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//                   <path d="M6 9L12 15L18 9" stroke="#2C2C2C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
//                   </svg>
//                 </button>
//               </div>

//               {(activeFaqDropdown !== null && activeFaqDropdown.answer === faq.answer )&& (

//               <p>{faq.answer}</p>
//               )}

//             {/* <button onClick={(e) => handleFaqDropdown(e, faq)}>
//               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <path d="M6 9L12 15L18 9" stroke="#2C2C2C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
//               </svg>
//             </button> */}
//           </div>
//         </div>
//       )}</div>

//     </>
//   )
// }

// export default Faqs