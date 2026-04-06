import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '../../lib/supabaseClient';
import Socials from './Socials';

interface WaitListProps {
  // handleJoinWaitList: () => void;
  onClose: () => void;
}

interface InputFieldsetAttributes {
  id: string;
  label: string;
  type: "text" | "email";
  placeholder?: string | undefined;
  required?: boolean | undefined;
  name: string;
  validation?: ((value: string) => string | null) | undefined;
}

interface SelectFieldsetAttributes {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  options: SelectOptionsAttributes[];
  required?: boolean | undefined;
}

interface SelectOptionsAttributes {
  value: string;
  label: string;
}

interface FormErrors {
  [key: string]: string;
}

interface FormDataState {
  fullName: string;
  email: string;
  joiningAs: string;
  purpose: string;
}

interface CustomSelectProps {
  name: string;
  placeholder: string;
  options: SelectOptionsAttributes[];
  required?: boolean | undefined;
  value: string;
  onChange: (value: string) => void;
  error?: string | undefined;
  onFocus?: (() => void) | undefined;
  onBlur?: (() => void) | undefined;
  isFocused?: boolean | undefined;
}

function CustomSelect({ 
  name, 
  placeholder, 
  options, 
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
  
  const selectedOption = options.find(opt => opt.value === value);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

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
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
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
      
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-lg max-h-60 overflow-y-auto z-50 border border-[#E5E5E5]">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleSelect(option.value)}
              className={`w-full text-left px-4 py-3 hover:bg-[#F9FBFA] transition-colors ${
                value === option.value ? 'bg-[#F9FBFA] text-[#1F7F5C]' : 'text-[#2C2C2C]'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Validation functions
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

// function WaitList({ handleJoinWaitList }: WaitListProps) {
function WaitList({ onClose }: WaitListProps) {
  const [formData, setFormData] = useState<FormDataState>({
    fullName: '',
    email: '',
    joiningAs: '',
    purpose: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const isFormValid = 
    formData.fullName.trim() !== '' &&
    formData.email.trim() !== '' &&
    formData.joiningAs !== '' &&
    formData.purpose !== '' &&
    Object.keys(errors).length === 0;

  const hasAnyInput = Object.values(formData).some(value => value.trim() !== '');

  const inputFieldsetAttributes: InputFieldsetAttributes[] = [
    {
      id: "fullName",
      name: "fullName",
      label: "Full name",
      type: "text",
      placeholder: "Enter Full Name",
      required: true,
      validation: validateFullName
    },
    {
      id: "email",
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "Enter Email Address",
      required: true,
      validation: validateEmail
    }
  ];

  const userTypeOptions: SelectOptionsAttributes[] = [
    { value: "creator", label: "Creator" },
    { value: "brand", label: "Brand" },
    { value: "seller", label: "Seller" },
    { value: "exploring", label: "Just exploring" }
  ];

  const purposeOptions: SelectOptionsAttributes[] = [
    { value: "findingBrandDeals", label: "Finding Brand deals" },
    { value: "growingAsCreator", label: "Growing as a creator" },
    { value: "discoveringCreators", label: "Discovering creators" },
    { value: "managingCollaborationsAndDeals", label: "Managing collaborations and deals" },
  ];

  const selectFieldsetAttributes: SelectFieldsetAttributes[] = [
    {
      id: "joiningAs",
      name: "joiningAs",
      label: "Your joining us as",
      placeholder: "Choose from dropdown",
      options: userTypeOptions,
      required: true
    },
    {
      id: "purpose",
      name: "purpose",
      label: "What do you want Creatorum for?",
      placeholder: "Choose from dropdown",
      options: purposeOptions,
      required: true
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    const field = inputFieldsetAttributes.find(f => f.name === name);
    if (field?.validation) {
      const error = field.validation(value);
      setErrors(prev => {
        const newErrors = { ...prev };
        if (error) {
          newErrors[name] = error;
        } else {
          delete newErrors[name];
        }
        return newErrors;
      });
    }
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[name];
      return newErrors;
    });
  };

  const handleBlur = (fieldName: string) => {
    setTouched(prev => ({ ...prev, [fieldName]: true }));
    setFocusedField(null);

    if (fieldName === 'joiningAs' || fieldName === 'purpose') {
      if (!formData[fieldName as keyof FormDataState]) {
        setErrors(prev => ({
          ...prev,
          [fieldName]: 'This field is required'
        }));
      }
    }
  };

  const handleFocus = (fieldName: string) => {
    setFocusedField(fieldName);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    setTouched({
      fullName: true,
      email: true,
      joiningAs: true,
      purpose: true
    });

    const newErrors: FormErrors = {};
    
    inputFieldsetAttributes.forEach(field => {
      if (field.validation) {
        const error = field.validation(formData[field.name as keyof FormDataState]);
        if (error) {
          newErrors[field.name] = error;
        }
      }
    });

    if (!formData.joiningAs) {
      newErrors.joiningAs = 'Please select an option';
    }
    if (!formData.purpose) {
      newErrors.purpose = 'Please select an option';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      try {
        // await new Promise(resolve => setTimeout(resolve, 1000));
        // console.log('Form submitted:', formData);
            const { error } = await supabase
      .from('creatorum_launch_waitlist')
      .insert({
        full_name: formData.fullName,
        email: formData.email,
        joining_as: formData.joiningAs,
        purpose: formData.purpose,
      });

    if (error) {
      console.error(error);
      throw error;
    }
      setIsSuccess(true);

      setTimeout(() => {
        onClose();
      }, 2500);
      } catch (error) {
        console.error('Submission error:', error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const getFieldsetClassName = (fieldName: string) => {
    const isFocused = focusedField === fieldName;
    const hasValue = formData[fieldName as keyof FormDataState];
    const hasError = touched[fieldName] && errors[fieldName];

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

  return (
    <div className='absolute top-15 left-0 right-0 bottom-0 lg:w-2/3 lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:h-auto py-10 px-6 lg:px-10 w-full rounded-3xl bg-[#F9FBFA] flex flex-col gap-y-6 z-60 overflow-y-auto'>
      <button 
        className='self-end' 
        // onClick={handleJoinWaitList}
        onClick={onClose}
        aria-label="Close"
      >
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M13.25 1.25L1.25 13.25M1.25 1.25L13.25 13.25" stroke="#C4C4C4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {isSuccess ? (
        <div className='flex flex-col items-center justify-center gap-y-4 flex-grow'>
          <div className='w-20 h-20 bg-gradient-to-r from-[#1F7F5C] to-[#38E5A6] rounded-full flex items-center justify-center'>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <path d="M5 13L9 17L19 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 className='text-2xl font-bold text-[#2C2C2C] text-center'>You're on the list!</h2>
          <p className='text-center text-[#2C2C2C] px-4'>
            Thank you for joining the Creatorum waitlist. We'll be in touch soon with early access details!
          </p>
        </div>
      ) : (
        <form className='flex flex-col gap-y-5' onSubmit={handleSubmit}>
          {inputFieldsetAttributes.map(inputAttribute => (
            <div key={inputAttribute.id}>
              <fieldset 
                className={getFieldsetClassName(inputAttribute.name)}
                style={
                  (focusedField === inputAttribute.name || (hasAnyInput && formData[inputAttribute.name as keyof FormDataState])) && 
                  !errors[inputAttribute.name]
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
                  name={inputAttribute.name}
                  placeholder={inputAttribute.placeholder}
                  value={formData[inputAttribute.name as keyof FormDataState]}
                  onChange={handleInputChange}
                  onFocus={() => handleFocus(inputAttribute.name)}
                  onBlur={() => handleBlur(inputAttribute.name)}
                  required={inputAttribute.required}
                />
              </fieldset>
              {touched[inputAttribute.name] && errors[inputAttribute.name] && (
                <p className="text-red-500 text-xs mt-1 px-4">{errors[inputAttribute.name]}</p>
              )}
            </div>
          ))}

          {selectFieldsetAttributes.map(selectFieldsetAttribute => (
            <div key={selectFieldsetAttribute.id}>
              <fieldset 
                className={getFieldsetClassName(selectFieldsetAttribute.name)}
                style={
                  (focusedField === selectFieldsetAttribute.name || (hasAnyInput && formData[selectFieldsetAttribute.name as keyof FormDataState])) && 
                  !errors[selectFieldsetAttribute.name]
                    ? {
                        backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #1F7F5C, #38E5A6)',
                        backgroundOrigin: 'padding-box, border-box',
                        backgroundClip: 'padding-box, border-box',
                      }
                    : undefined
                }
              >
                <legend className='text-xs px-2 text-[#2C2C2C]'>
                  {selectFieldsetAttribute.label}
                </legend>
                <CustomSelect
                  name={selectFieldsetAttribute.name}
                  placeholder={selectFieldsetAttribute.placeholder}
                  options={selectFieldsetAttribute.options}
                  required={selectFieldsetAttribute.required}
                  value={formData[selectFieldsetAttribute.name as keyof FormDataState]}
                  onChange={(value) => handleSelectChange(selectFieldsetAttribute.name, value)}
                  onFocus={() => handleFocus(selectFieldsetAttribute.name)}
                  onBlur={() => handleBlur(selectFieldsetAttribute.name)}
                  isFocused={focusedField === selectFieldsetAttribute.name}
                />
              </fieldset>
              {touched[selectFieldsetAttribute.name] && errors[selectFieldsetAttribute.name] && (
                <p className="text-red-500 text-xs mt-1 px-4">{errors[selectFieldsetAttribute.name]}</p>
              )}
            </div>
          ))}

          <button 
            type='submit' 
            disabled={!isFormValid || isSubmitting}
            className={`px-4 py-3 w-full rounded-full transition-all duration-200 ${
              isFormValid && !isSubmitting
                ? 'bg-[#2C2C2C] text-white cursor-pointer hover:bg-[#1a1a1a]' 
                : 'bg-[#2C2C2C] text-[#FFFFFF80] cursor-not-allowed'
            }`}
          >
            {isSubmitting ? 'Saving...' : 'Save my Spot'}
          </button>
        </form>
      )}

      <Socials connectWithUsTextStyling='#0000' />
    </div>
  );
}

export default WaitList;