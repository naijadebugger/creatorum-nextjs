import React from 'react'

interface QuantitySelectorProps {
    price?: number | undefined;
    // onIncrease : (arg: number) => void;
    onIncrease : ()=> void;
    // onDecrease: (arg: number) => void;
    onDecrease: () => void;
    isDisabled?: boolean; // this prop covers both hasDonated and isCurrProductAddedToCart
    isReadOnly?: boolean;// Optional: Change label or style if already in cart
    minQtn?: number;
    quantity?: number;
    variant: 'quantity' | 'price'; // FundIt has variance of price, Products has a variance of quantity
}

const formatPrice = (p?: number) => {
    if (p === undefined) return "Price on Request";
    return `NGN ${p.toLocaleString()}.00`;
}

function QuantitySelector({ 
    price,
    onIncrease,
    onDecrease, 
    isDisabled = false,
    minQtn = 1,
    quantity,
    variant,
} : QuantitySelectorProps) {

    const internalIncrease = () => {
        if (isDisabled) return;

        // // if(variant === 'price' && isDisabled) return;
        // if(variant === 'price' ) return;
        // if (variant === 'quantity') { //if we are buying items (quantity variant)
        //     console.log("quantity: ", quantity)
        // }
        onIncrease();
    };

    const internalDecrease = () => {
        if (isDisabled) return;

        if (variant === 'price') { // if we are donating money (price variant)
            // if (isDisabled) return;
            // Stop if price is missing or at minimum
          if (!price || price <= minQtn) return;
            console.log("price variant logic passed");
            console.log("price variant", variant)
        }

        if (variant === 'quantity') { //if we are buying items (quantity variant)
            console.log("quantity variant", variant)

            // if ((quantity || 0) <= minQtn) return; // fallback to 1 if quantity is undefined
            if (quantity !== undefined && quantity <= minQtn) return; // fallback to 1 if quantity is undefined
            // console.log("quantity variant", variant)
        }
        onDecrease();
    };

   

        
    if(variant === 'price') {
        return (
            <div className='flex gap-x-4 mt-3 items-center justify-between px-3 w-full'>
                <button 
                    onClick={internalDecrease} 
                    className='bg-[#F2F2F2] w-10 p-2 rounded-full'
                    disabled={isDisabled || !price || price  <= minQtn}
                >-</button>

                <p>{formatPrice(price)}</p>

                <button 
                    onClick={internalIncrease} 
                    className='bg-[#F2F2F2] w-10 p-2 rounded-full'
                    disabled={isDisabled}
                >+</button>
            </div>
        )
    }

    if(variant ===  'quantity') {
        return (
        <div className='flex gap-x-4 mt-3 items-center'>
            <button onClick={internalDecrease} className='bg-[#F2F2F2] w-10 p-2 rounded-full'>-</button>
            <p>{quantity}</p>
            <button onClick={internalIncrease} className='bg-[#F2F2F2] w-10 p-2 rounded-full'>+</button>
        </div> 
        );
    }

}

export default QuantitySelector