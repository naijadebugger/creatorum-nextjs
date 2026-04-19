import React from 'react'
import Button from './Button';
interface FormSuccessViewProps {
    // activeProduct
    activeProduct?: {
    btnText: string;
    action: string;
  // } | undefined;
    }

}

function FormSuccessView({ activeProduct }: FormSuccessViewProps) {

    const handleMockDownload = () => {
  
    }


    const SUCCESS_CONTENT = {
        BOOKING: {
            title: "Session Booked!",
            message: "Check your email for the meeting link and calendar invite. See you soon!",
            showDownloadBtn: false
        },
        DOWNLOAD: {
            title: "Download Ready!",
            message: "Your file is ready. Click the button below to start your download.",
            showDownloadBtn: true
        },
    
        BUY: {
            title: "Purchase Successful!",
            message: "Your order has been placed. We'll notify you as soon as it's ready for pickup or shipping.",
            showDownloadBtn: false
        },
    
        TICKET: {
            title: "You're Going!",
            message: "Your ticket has been sent to your email address. See you there!",
            showDownloadBtn: false
        },
        // BOOKING
        // BUY

        // DEFAULT: {
        SIGNUP: {
            title: "You're on the list!",
            message: "Thank you for joining. We'll be in touch soon with early access details!",
            showDownloadBtn: false
        },
        // GET_MINE: {
        GET_NEW_TEMPLATE: {
            title: "Order Confirmed!",
            message: "Thank you for your purchase! Check your email for the access link.",
            showDownloadBtn: true
        },
    };

        // 1. Get the action from the product (e.g., "GET_MINE")
    // console.log("activeProduct: ", activeProduct)
    // const action = activeProduct?.action;
    // console.log("action", action)

    // // 2. Force the type so TypeScript allows the lookup
    // const currentAction = action as keyof typeof SUCCESS_CONTENT;

    // // 3. Select the specific content
    // const content = SUCCESS_CONTENT[currentAction];

    // // 4. Safety Check: If for some reason the action doesn't exist, 
    // // we show the SIGNUP message as a final fallback to prevent a crash.
    // const displayContent = content || SUCCESS_CONTENT.SIGNUP;


  return (
    <div>
        <div className='flex flex-col items-center justify-ucenter gap-y-4 flex-grow text-center py-10'>
    {/* checkmark icon */}
    <div className='w-20 h-20 bg-gradient-to-r from-[#1F7F5C] to-[#38E5A6] rounded-full flex items-center justify-center'>
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
        <path d="M5 13L9 17L19 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>

    {/* dynamic Text */}
    {/* <h2 className='text-2xl font-bold text-[#2C2C2C]'>
      {(SUCCESS_CONTENT[activeProduct?.action] || SUCCESS_CONTENT.DEFAULT).title}
    </h2> */}
    <h2 className='text-2xl font-bold text-[#2C2C2C]'>
    {/* {(SUCCESS_CONTENT[activeProduct?.action as keyof typeof SUCCESS_CONTENT] ?? SUCCESS_CONTENT.DEFAULT).title} */}
    {(SUCCESS_CONTENT[activeProduct?.action as keyof typeof SUCCESS_CONTENT]).title}
  </h2>
    <p className='text-[#2C2C2C] px-4'>
      {/* {(SUCCESS_CONTENT[activeProduct?.action as keyof typeof SUCCESS_CONTENT] ?? SUCCESS_CONTENT.DEFAULT).message} */}
      {(SUCCESS_CONTENT[activeProduct?.action as keyof typeof SUCCESS_CONTENT]).message}
    </p>

    {/* Optional Download Button for Fulfillment */}
    {(SUCCESS_CONTENT[activeProduct?.action as keyof typeof SUCCESS_CONTENT]).showDownloadBtn && (
      // <button 
      //   onClick={handleMockDownload} 
      //   className={cardBtnStyling}
      // >
      //   Download Now
      // </button>

      <Button btnTitle='Download Now' buttonFn={handleMockDownload} />
    )}
  </div>
  {/* <div className='flex flex-col items-center justify-center gap-y-4 text-center py-10'>
        <div className='w-20 h-20 bg-gradient-to-r from-[#1F7F5C] to-[#38E5A6] rounded-full flex items-center justify-center'>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <path d="M5 13L9 17L19 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
  
        <h2 className='text-2xl font-bold text-[#2C2C2C]'>
          {displayContent.title}
        </h2>
        
        <p className='text-[#2C2C2C] px-4'>
          {displayContent.message}
        </p>
  
        {displayContent.showDownloadBtn && (
          <button className={cardBtnStyling}>
            Download Now
          </button>
        )}
      </div> */}
    </div>
  )
}

export default FormSuccessView