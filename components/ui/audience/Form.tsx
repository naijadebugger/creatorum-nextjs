'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useForm, type SubmitHandler } from "react-hook-form"
import FormSuccessView from './FormSuccessView';

const cardBtnStyling = 'bg-gradient-to-r from-[#2d8a64] to-[#4ade80] text-white font-semibold py-1.5 px-10 rounded-full shadow-lg shadow-emerald-200/50 hover:opacity-90 transition-opacity text-nowrap';

// this is for the inputs that don't have multiple options to select from
interface InputFieldsetAttributes {
  id: string;
  // label: string;
  label?: string;
  type: "text" | "email";
  placeholder?: string | undefined;
  required?: boolean | undefined;
  // name: string;
  name: keyof FormDataState; // tells TS the name must be a key from the FormDataState
  validation?: ((value: string) => string | null) | undefined;
  isFieldVisible: boolean; // determines if this field will be rendered on the browser
}


interface FormDataState {
  // fullName: string;
  fullName?: string; // checkout page doesn't include this field
  email: string;
  joiningAs: string;
  purpose: string;
  pickupDestination?: string; // for only the checkout page
}

interface CustomSelectProps {
  name: string;
  placeholder: string;
  required?: boolean | undefined;
  value: string;
  onChange: (value: string) => void;
  error?: string | undefined;
  onFocus?: (() => void) | undefined;
  onBlur?: (() => void) | undefined;
  isFocused?: boolean | undefined;
}

interface FormProps {
  // isEmailVisible: boolean;
  isPickupDestinationVisible?: boolean;
  isEmailVisible?:boolean;
    activeProduct?: {
    id: number;
    slug: string;
    title: string;
    image: string;
    action: string; 
    btnText: string;
    price?: number; // optional since free guides might not have it
    [key: string]: any; // allows extra fields without crashing the type checker
  } | undefined | null;
}

function CustomSelect({ 
  name, 
  placeholder, 
  required, 
  value, 
  onChange, 
  error,
  onFocus,
  onBlur,
  isFocused 
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);


//   const selectedOption = options.find(opt => opt.value === value);

  // const handleSelect = (optionValue: string) => {
  //   onChange(optionValue);
  //   setIsOpen(false);
  // };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        onBlur?.();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onBlur]);

  const handleToggle = () => {
    if (!isOpen) {
      onFocus?.();
    }
    setIsOpen(!isOpen);
  };

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={handleToggle}
        className={`w-full text-left flex items-center justify-between ${
          value ? 'text-[#2C2C2C]' : 'text-[#C4C4C4]'
        }`}
      >
        {/* <span>{selectedOption ? selectedOption.label : placeholder}</span> */}
        <svg 
          width="12" 
          height="8" 
          viewBox="0 0 12 8" 
          fill="none" 
          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
        >
          <path d="M1 1.5L6 6.5L11 1.5" stroke="#C4C4C4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
}

// validation functions
const validateFullName = (value: string): string | null => {
  if (!value.trim()) {
    return 'Full name is required';
  }
  if (value.trim().length < 2) {
    return 'Please enter your full name';
  }
  return null;
};

const validateEmail = (value: string): string | null => {
  if (!value.trim()) {
    return 'Email is required';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value)) {
    return 'Please enter a valid email address';
  }
  return null;
};

const validatePickupDestination = (value: string): string | null => {
  // i'll still add more validation depending on what the goal is 
  if(!value.trim()){
    return "Pickup Destination is required";

  }
  return null

}
function Form({  activeProduct, isPickupDestinationVisible, isEmailVisible }: FormProps) {
  const [isSuccess, setIsSuccess] = useState(false);

  // console.log("activeProduct", activeProduct) //activeProduct.btnText

    const {
    register,
    handleSubmit, 
    formState: { errors, isSubmitting, isValid, touchedFields },
    watch, // using watch to track values for styling
    reset
  // } = useForm({
  } = useForm<FormDataState>({
    mode: "onChange", // ensures validation runs as the user types
    defaultValues: {
      fullName: "",
      email: "",
      pickupDestination: "",
    }
  });

  const watchedValues = watch(); // watch all fields so styling logic knows when an input has a value

  const getDynamicButtonTitle = () => {
    // If we're in checkout, it's usually static
    // if (isPickupDestinationVisible) return "Confirm Order";
    
    // // In Digital Tab, use the product's specific text, or the general prop fallback
    // return activeProduct?.btnText || submitBtnTitle || "Sign Up Here!";

    // const currentButtonTitle = isPickupDestinationVisible 
    // return  isPickupDestinationVisible
    // ? "Confirm Order" 
    // : (activeProduct?.btnText || submitBtnTitle || "Sign Up Here!");

    // return currentButtonTitle;
  };

  const [focusedField, setFocusedField] = useState<string | null>(null);

  const hasAnyInput = Object.values(watchedValues).some(value => value.trim() !== '');
  

  const inputFieldsetAttributes: InputFieldsetAttributes[] = [
    {
      id: "fullName",
      name: "fullName",
      label: "Full name",
      type: "text",
      placeholder: "Enter Full Name",
      required: true,
      validation: validateFullName,
      isFieldVisible: true, // always true because this field appears everywhere the Form is used
      
    },
    {
      id: "email",
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "Enter Email Address",
      required: true,
      validation: validateEmail,
      isFieldVisible: isEmailVisible || false // this field is only visible in the Digital Tab Form

    },

    // this field is optional, only shows in checkout page
    {
      id: "pickupDestination",
      name: "pickupDestination",
      type: "text",
      placeholder: "Pickup Destination",
      required: true,
      validation: validatePickupDestination,
      isFieldVisible: isPickupDestinationVisible || false, // this field is only visible in the Form in the  checkout page in Products Tab
    }
  ];

  const getFieldsetClassName = (fieldName: keyof FormDataState) => {
    const isFocused = focusedField === fieldName;
    // const hasValue = formData[fieldName as keyof FormDataState];
    // const hasError = touched[fieldName] && errors[fieldName];

    const hasValue = !!watchedValues[fieldName]; // check watched values
    const hasError = !!errors[fieldName];     // check RHF errors

    let className = 'border-2 rounded-full py-3 px-4 transition-all duration-200 ';
    
    if (hasError) {
      className += 'border-red-500';
    } else if (isFocused || (hasAnyInput && hasValue)) {
      // Use a gradient as border using background-clip trick
      className += 'border-transparent bg-gradient-to-r from-[#1F7F5C] to-[#38E5A6] bg-clip-padding';
      // Add style to make the content background white
      className += ' [background-clip:padding-box,border-box] [background-origin:padding-box,border-box]';
      className += ' [background-image:linear-gradient(white,white),linear-gradient(to_right,#1F7F5C,#38E5A6)]';
    } else {
      className += 'border-[#2C2C2C]';
    }
    return className;
  };

  //  onSubmit must follow the React Hook Form SubmitHandler type, where the form data has the structure as FormDataState
  const onSubmit:  SubmitHandler<FormDataState> = async (data) => {
    console.log("Form Data:", data);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const actionsThatNeedCheckout = ["GET_NEW_TEMPLATE", "BUY", "BOOKING"];
      const currentAction = activeProduct?.action || "";

      if (actionsThatNeedCheckout.includes(currentAction)) {
      console.log("Redirecting to checkout for:", activeProduct?.slug);
      // navigate(`/checkout/${activeProduct.slug}`); 
    } else {
      // for DOWNLOAD, SIGNUP, TICKET
      setIsSuccess(true);
    }
  } catch (error) {
    console.error("Submission failed", error);
  }
    }

  return (
    <div className='py-10 px-6 lg:px-10 w-full rounded-3xl bg-[#F9FBFA] flex flex-col gap-y-6 '>
      {isSuccess ? (
        // <FormSuccessView activeProduct={activeProduct} />
        <FormSuccessView
          activeProduct={
            activeProduct
              ? { btnText: activeProduct.btnText, action: activeProduct.action }
              : undefined
          }
        />

      ) : (
        <form className='flex flex-col gap-y-5' onSubmit={handleSubmit(onSubmit)}>
          {inputFieldsetAttributes.map(inputAttribute => (
         inputAttribute.isFieldVisible && (
              <div key={inputAttribute.id}>
                <fieldset 
                  className={getFieldsetClassName(inputAttribute.name)}
                  style={
                    (focusedField === inputAttribute.name || !!watchedValues[inputAttribute.name as keyof FormDataState]) && 
                    !errors[inputAttribute.name as keyof FormDataState]
                      ? {
                          backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #1F7F5C, #38E5A6)',
                          backgroundOrigin: 'padding-box, border-box',
                          backgroundClip: 'padding-box, border-box',
                        }
                      : undefined
                  }
                >
                  <legend className='text-xs px-2 text-[#2C2C2C]'>
                    {inputAttribute.label}
                  </legend>
            
                  <input
                  className='w-full indent-2 text-[#2C2C2C] placeholder:text-[#C4C4C4] bg-transparent outline-none'
                  type={inputAttribute.type}
                  placeholder={inputAttribute.placeholder}
                  {...register(inputAttribute.name as keyof FormDataState, { 
                    required: inputAttribute.required ? "This field is required" : false,
                    validate: (value) => {
                      if (!inputAttribute.validation) return true;
                      const result = inputAttribute.validation(value || "");
                      return result === null ? true : result;
                    }
                  })}
                />
                </fieldset>
              
                {errors[inputAttribute.name] && (
                  <p className="text-red-500 text-xs mt-1 px-4">{errors[inputAttribute.name]?.message}</p>
                )}
              </div>
           )
         
          ))}
          {activeProduct?.btnText && (
            <>
      
            {activeProduct?.btnText && (
            <button 
              type='submit' 
              disabled={!isValid || isSubmitting} 
              className={`${cardBtnStyling} ${(!isValid || isSubmitting) ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? 'Processing...' : activeProduct.btnText} 
            </button>
          )}
            </>
          )}
        </form>
      )}

    </div>
  );
}

export default Form;