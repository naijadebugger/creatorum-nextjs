import React from 'react'
// import ProfilePic from '/images/profile-pic.png'
import Image from 'next/image';

interface ProfileSectionProps {
  slogan: string;
  title?: string;
  subtext?: string;
  name?: string;

}

function ProfileSection({ slogan, title, name, subtext}: ProfileSectionProps) {
  return (
    <div className=''>
      <div className='relative bg-linear-to-r from-[#701a1a] to-[#c2b910] py-7 my-5 mx-7'>
          <p className=' text-center bg-re-400 x-4 '>{slogan}</p>
        {/* <img className='absolute left- bottom- w-12 h-12 rounded-full' src={ProfilePic} alt="Profile" /> */}
        <Image
          className='absolute left- bottom- w-12 h-12 rounded-full'
          src='/images/profile-pic.png'
          alt="Profile"
          width={48}
          height={48}
        />
      </div>
      <div className='px-4 space-y-2'>
      </div>
    {/* <p className='ml-33'>Welcome to Gadgets and Things!</p> */}
    <p className='ml- text-center'>{title}</p>
    <p className='ml- text-center'>{subtext}</p>
    <p className='ml- text-center'>{name}</p>
    </div>
  )
}

export default ProfileSection