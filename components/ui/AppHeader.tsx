'use client'; // 1. CRITICAL: Needed for state and navigation

import React from 'react'
// import { Link } from 'react-router-dom'
import Link from 'next/link'; // 2. Swapped from react-router-dom
// import { useNavigate } from 'react-router-dom';
import { useRouter } from 'next/navigation'; // 3. Swapped from react-router-dom
import ShareButton from './audience/ShareButton';
// import { useThemeStore } from '../../store/global/useThemeStore';
import { useThemeStore } from '@/store/global/useThemeStore'; // 4. Using @ alias

interface AppHeaderProps {
    headerTitle?: string;
    isShareButtonVisible?:  boolean;
}

function AppHeader({ headerTitle, isShareButtonVisible }: AppHeaderProps) {
    const theme = useThemeStore((state) => state.theme)
    const toggleTheme = useThemeStore((state) => state.toggleTheme)
    // const handleToggleTheme = () => toggleTheme();

    // const navigate = useNavigate();
    // const handleBackNavigation = () => navigate(-1);

    const router = useRouter(); // 5. Next hook name change

    const handleBackNavigation = () => {
        // router.back() is the Next equivalent of navigate(-1)
        router.back();
    };


  return (
      <div className='flex w-full justify-between items-center px-6 py-4'>
          <button onClick={handleBackNavigation} className='cursor-pointer'>
          {/* back arrow icon  */}
          <svg width="26" height="23" viewBox="0 0 26 23" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0.43934 9.98528C-0.146447 10.5711 -0.146447 11.5208 0.43934 12.1066L9.98528 21.6525C10.5711 22.2383 11.5208 22.2383 12.1066 21.6525C12.6924 21.0668 12.6924 20.117 12.1066 19.5312L3.62132 11.0459L12.1066 2.56066C12.6924 1.97487 12.6924 1.02513 12.1066 0.439339C11.5208 -0.146448 10.5711 -0.146448 9.98528 0.439339L0.43934 9.98528ZM24.5 12.5459H26V9.54594H24.5V11.0459V12.5459ZM1.5 11.0459V12.5459H24.5V11.0459V9.54594H1.5V11.0459Z" fill="#2C2C2C"/>
          </svg>
          </button>

          <p className='text-3xl font-bold'>{headerTitle}</p>

          <div className='flex gap-x-3'>
           {isShareButtonVisible && <ShareButton />}

            {/* toggle theme icon  */}
           {/* <button 
                className='cursor-pointer'
                // onClick={toggleTheme()}
                onClick={() => toggleTheme()}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill={`${theme === 'light' ? '#000' : '#fff'}`} d="M12 21q-3.775 0-6.387-2.613T3 12q0-3.45 2.25-5.988T11 3.05q.325-.05.575.088t.4.362t.163.525t-.188.575q-.425.65-.638 1.375T11.1 7.5q0 2.25 1.575 3.825T16.5 12.9q.775 0 1.538-.225t1.362-.625q.275-.175.563-.162t.512.137q.25.125.388.375t.087.6q-.35 3.45-2.937 5.725T12 21" /></svg>
           </button> */}

            {/* cart icon */}
          {/* <Link to={'/audience-view/gadgets-and-things/products/your-cart'}> */}
          {/* Next Link uses href instead of to */}
          <Link href='/audience/cart'>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* <g clip-path="url(#clip0_796_3023)"> */}
            <g clipPath="url(#clip0_796_3023)">
            <path d="M1 1H5L7.68 14.39C7.77144 14.8504 8.02191 15.264 8.38755 15.5583C8.75318 15.8526 9.2107 16.009 9.68 16H19.4C19.8693 16.009 20.3268 15.8526 20.6925 15.5583C21.0581 15.264 21.3086 14.8504 21.4 14.39L23 6H6M10 21C10 21.5523 9.55228 22 9 22C8.44772 22 8 21.5523 8 21C8 20.4477 8.44772 20 9 20C9.55228 20 10 20.4477 10 21ZM21 21C21 21.5523 20.5523 22 20 22C19.4477 22 19 21.5523 19 21C19 20.4477 19.4477 20 20 20C20.5523 20 21 20.4477 21 21Z" stroke="#1E1E1E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </g>
            <defs>
            <clipPath id="clip0_796_3023">
            <rect width="24" height="24" fill="white"/>
            </clipPath>
            </defs>
            </svg>
          </Link>
        </div>
      </div>
  )
}

export default AppHeader