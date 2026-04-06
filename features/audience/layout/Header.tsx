import React from 'react'

function Header() {
  return (
    <div className='flex items-center px-4 py-4 space-x-4 border-b'>
                <button onClick={() => console.log("go back")}>
                    <svg width="26" height="23" viewBox="0 0 26 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.43934 9.98528C-0.146447 10.5711 -0.146447 11.5208 0.43934 12.1066L9.98528 21.6525C10.5711 22.2383 11.5208 22.2383 12.1066 21.6525C12.6924 21.0668 12.6924 20.117 12.1066 19.5312L3.62132 11.0459L12.1066 2.56066C12.6924 1.97487 12.6924 1.02513 12.1066 0.439339C11.5208 -0.146448 10.5711 -0.146448 9.98528 0.439339L0.43934 9.98528ZM24.5 12.5459H26V9.54594H24.5V11.0459V12.5459ZM1.5 11.0459V12.5459H24.5V11.0459V9.54594H1.5V11.0459Z" fill="#2C2C2C"/>
                    </svg>
                </button>
                <h1 className='font-semibold text-lg'>Gadgets and Things</h1>
        </div>
  )
}

export default Header