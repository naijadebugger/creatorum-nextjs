import React from 'react';
import { useState } from 'react';
// import { Link } from 'react-router-dom';

interface LandingPageHeaderProps {
  isScrolled: boolean;
  // SHOULD PROBABLY HAVE ONE VARIABLE TO NAVIGATE TO Home, Faqs,...
  // THEN AN IF OR SWITCH STATEMENT  TO HANDLE THIS ??
  scrollToHome: () => void; // scrolls to Home
  scrollToAboutUs: () => void;
  scrollToBenefits: () => void;
  scrollToFeatures: () => void;
  scrollToFaqs: () => void; // scrolls to FAQs
  // scrollToFeatures: () => void;
  // scrollToAboutUs: () => void;
  handleJoinWaitList: () => void;
}

function LandingPageHeader({ scrollToHome, isScrolled, scrollToAboutUs, scrollToBenefits, scrollToFeatures, scrollToFaqs, handleJoinWaitList,  }: LandingPageHeaderProps) {
  const [isBurgerMenuActive, setIsBurgerMenuActive] = useState(false);

  const handleBurgerMenu = (): void => setIsBurgerMenuActive(!isBurgerMenuActive);

  const handleMenuItemClick = (action: () => void) => {
    action();
    setIsBurgerMenuActive(false);
  };

  return (
    <nav className='flex fixed h-15 bg-[#A3A3A340] backdrop-blur-sm justify-between items-center border-b-[#F9FBFA] w-full top-0 p-2 z-50'>
      <h1 className='text-[#2C2C2C] text-3xl font-semibold px-4'>
        Creatorum
      </h1>

      <div className='grid place-items-end gap-y-1'>
        <button onClick={handleBurgerMenu} className='px-4' aria-label="Toggle menu">
          {isBurgerMenuActive ? (
            <svg width="46" height="46" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path stroke='#2C2C2C' d="M7.66667 34.5C6.60812 34.5 5.75 33.6419 5.75 32.5833C5.75 31.5248 6.60812 30.6667 7.66667 30.6667H28.75C29.8085 30.6667 30.6667 31.5248 30.6667 32.5833C30.6667 33.6419 29.8085 34.5 28.75 34.5H7.66667ZM38.9083 31.2417C38.1674 31.9826 36.966 31.9826 36.225 31.2417L29.3975 24.4142C28.6165 23.6332 28.6165 22.3668 29.3975 21.5858L36.225 14.7583C36.966 14.0174 38.1674 14.0174 38.9083 14.7583C39.6493 15.4993 39.6493 16.7007 38.9083 17.4417L34.7642 21.5858C33.9832 22.3668 33.9832 23.6332 34.7642 24.4142L38.9083 28.5583C39.6493 29.2993 39.6493 30.5007 38.9083 31.2417ZM7.66667 24.9167C6.60812 24.9167 5.75 24.0585 5.75 23C5.75 21.9415 6.60812 21.0833 7.66667 21.0833H23C24.0585 21.0833 24.9167 21.9415 24.9167 23C24.9167 24.0585 24.0585 24.9167 23 24.9167H7.66667ZM7.66667 15.3333C6.60812 15.3333 5.75 14.4752 5.75 13.4167C5.75 12.3581 6.60812 11.5 7.66667 11.5H28.75C29.8085 11.5 30.6667 12.3581 30.6667 13.4167C30.6667 14.4752 29.8085 15.3333 28.75 15.3333H7.66667Z" fill="#1D1B20"/>
            </svg>
          ) : (
            <svg width="34" height="34" viewBox="0 0 34 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.75 11.75H31.75M1.75 1.75H31.75M1.75 21.75H31.75" stroke="#2C2C2C" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </button>

        {/* hamburger menu with slide-in animation */}
        <div 
          className={`fixed top-15 right-0 bg-[#F9FBFA] shadow-lg rounded-tl-3xl rounded-bl-3xl z-50 transition-transform duration-300 ease-in-out ${
            isBurgerMenuActive ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className='flex flex-col items-start px-12 py-6 gap-y-4'>
              <button 
                onClick={() => handleMenuItemClick(scrollToHome)}
                className='text-[#2C2C2C] hover:text-[#1F7F5C] transition-colors font-medium text-lg'
              >
                Home
              </button>
              <button
                // onClick={() => setIsBurgerMenuActive(false)}
                onClick={() => handleMenuItemClick(scrollToFeatures)}
                className='text-[#2C2C2C] hover:text-[#1F7F5C] transition-colors font-medium text-lg'
              >
                Features
              </button>

              <button
                // onClick={() => setIsBurgerMenuActive(false)}
                onClick={() => handleMenuItemClick(scrollToAboutUs)}

                className='text-[#2C2C2C] hover:text-[#1F7F5C] transition-colors font-medium text-lg'
              >
                About us
              </button>

              <button
                // onClick={() => setIsBurgerMenuActive(false)}
                onClick={() => handleMenuItemClick(scrollToBenefits)}

                className='text-[#2C2C2C] hover:text-[#1F7F5C] transition-colors font-medium text-lg'
              >
                Benefits
              </button>

            {/* </Link> */}

              <button 
                onClick={() => handleMenuItemClick(scrollToFaqs)}
                className='text-[#2C2C2C] hover:text-[#1F7F5C] transition-colors font-medium text-lg'
              >
                FAQ
              </button>

            <button 
              className='text-[#2C2C2C] hover:text-[#1F7F5C] transition-colors font-medium text-lg whitespace-nowrap mt-2 border-t border-gray-200 pt-4 w-full text-left' 
              onClick={() => handleMenuItemClick(handleJoinWaitList)}
            //   onClick={() => window.open(
            //   "https://docs.google.com/forms/d/e/1FAIpQLSeNM1y-A9PNc9pqfnu0HQq2zmjzvA0qisJqsmuGiy0bSLlxnA/viewform",
            //   "_blank"
            // )}
            >
              Join Waitlist
            </button>
          </div>
        </div>

        {/* Overlay when menu is open */}
        {isBurgerMenuActive && (
          <div 
            className='fixed inset-0 bg-black/20 z-40'
            onClick={handleBurgerMenu}
          />
        )}
      </div>
    </nav>
  );
}

export default LandingPageHeader;
