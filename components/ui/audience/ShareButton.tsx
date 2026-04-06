import React, { useState } from 'react'
import { useShareModal } from '../../../store/global/useShareModalStore'
// import { useShareModalContext } from '../../../context/ShareModalContext';

function ShareButton() {
  // const [isShareModalActive, setIsShareModalActive] = useState<boolean>(false);
  // const { isShareModalOpen, openShareModal, closeShareModal } = useShareModalContext();
  const openShareModal = useShareModal((state) => state.openShareModal)

  const handleShareButton = () => {
    console.log("ShareButton clicked!")
    // setIsShareModalActive(!isShareModalActive)
    openShareModal()
  }   

  return (
    <button onClick={handleShareButton} className='cursor-pointer'>
      {/* share icon */}
      <svg width="21" height="23" viewBox="0 0 21 23" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.84 12.76L13.67 16.74M13.66 5.76L6.84 9.74M19.25 4.25C19.25 5.90685 17.9069 7.25 16.25 7.25C14.5931 7.25 13.25 5.90685 13.25 4.25C13.25 2.59315 14.5931 1.25 16.25 1.25C17.9069 1.25 19.25 2.59315 19.25 4.25ZM7.25 11.25C7.25 12.9069 5.90685 14.25 4.25 14.25C2.59315 14.25 1.25 12.9069 1.25 11.25C1.25 9.59315 2.59315 8.25 4.25 8.25C5.90685 8.25 7.25 9.59315 7.25 11.25ZM19.25 18.25C19.25 19.9069 17.9069 21.25 16.25 21.25C14.5931 21.25 13.25 19.9069 13.25 18.25C13.25 16.5931 14.5931 15.25 16.25 15.25C17.9069 15.25 19.25 16.5931 19.25 18.25Z" stroke="#1E1E1E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
  )
}

export default ShareButton