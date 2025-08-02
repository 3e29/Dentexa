'use client';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface PhoneInputProps {
  onSubmit: (phone: string) => void;
}

const countryCodes = [
  { code: '+966', flag: '🇸🇦', name: 'Saudi Arabia' },
  { code: '+971', flag: '🇦🇪', name: 'UAE' },
  { code: '+974', flag: '🇶🇦', name: 'Qatar' },
  { code: '+973', flag: '🇧🇭', name: 'Bahrain' },
  { code: '+965', flag: '🇰🇼', name: 'Kuwait' },
];

// Phone validation rules by country
const phoneRules = {
  '+966': { length: 9, pattern: /^[5][0-9]{8}$/ }, // Saudi mobile starts with 5
  '+971': { length: 9, pattern: /^[5][0-9]{8}$/ }, // UAE mobile starts with 5
  '+974': { length: 8, pattern: /^[3-7][0-9]{7}$/ }, // Qatar mobile starts with 3-7
  '+973': { length: 8, pattern: /^[3-6][0-9]{7}$/ }, // Bahrain mobile starts with 3-6
  '+965': { length: 8, pattern: /^[569][0-9]{7}$/ }, // Kuwait mobile starts with 5,6,9
};

type ValidationResult = {
  isValid: boolean;
  error: string;
  type: 'required' | 'length' | 'format' | 'none';
};

export default function PhoneInput({ onSubmit }: PhoneInputProps) {
  const { t } = useTranslation();
  const [countryCode, setCountryCode] = useState(countryCodes[0].code);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [touched, setTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validatePhone = (phone: string, country: string): ValidationResult => {
    if (!phone) {
      return { 
        isValid: false, 
        error: t('phone.error.required', 'Phone number is required'), 
        type: 'required' 
      };
    }

    const rules = phoneRules[country as keyof typeof phoneRules];
    if (!rules) {
      return { 
        isValid: false, 
        error: t('phone.error.unsupported', 'Unsupported country code'), 
        type: 'format' 
      };
    }

    if (phone.length !== rules.length) {
      return { 
        isValid: false, 
        error: t('phone.error.length', `Phone number must be ${rules.length} digits`), 
        type: 'length' 
      };
    }

    if (!rules.pattern.test(phone)) {
      return { 
        isValid: false, 
        error: t('phone.error.format', 'Invalid phone number format'), 
        type: 'format' 
      };
    }

    return { isValid: true, error: '', type: 'none' };
  };

  // Real-time validation
  useEffect(() => {
    if (touched) {
      const validation = validatePhone(phoneNumber, countryCode);
      setError(validation.error);
      setIsValid(validation.isValid);
    }
  }, [phoneNumber, countryCode, touched, t]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    
    const validation = validatePhone(phoneNumber, countryCode);
    
    if (!validation.isValid) {
      setError(validation.error);
      setIsValid(false);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(`${countryCode}${phoneNumber}`);
    } catch (err) {
      setError(t('phone.error.submit', 'Failed to submit. Please try again.'));
      setIsValid(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    const rules = phoneRules[countryCode as keyof typeof phoneRules];
    const maxLength = rules?.length || 9;
    
    if (value.length <= maxLength) {
      setPhoneNumber(value);
      if (!touched) setTouched(true);
    }
  };

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCountryCode(e.target.value);
    setPhoneNumber(''); // Clear phone when country changes
    setError('');
    setIsValid(null);
    setTouched(false);
  };

  const handleInputBlur = () => {
    setTouched(true);
  };

  const getInputClasses = () => {
    const baseClasses = `
      w-full rounded-lg 
      px-3 py-2.5 
      text-base
      text-gray-700 bg-white/90 
      border-2 transition-all duration-200
      focus:outline-none focus:bg-white 
      placeholder-gray-400
      min-h-[44px]
      ${error && touched ? 'pr-8' : 'pr-16'}
    `;

    if (error && touched) {
      return `${baseClasses} border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200`;
    }
    
    if (isValid && phoneNumber) {
      return `${baseClasses} border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200`;
    }
    
    return `${baseClasses} border-transparent focus:ring-2 focus:ring-blue-300`;
  };

  const expectedLength = phoneRules[countryCode as keyof typeof phoneRules]?.length || 9;

  return (
    <div className="w-full max-w-[400px] mx-auto">
      <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-4 sm:mb-6 lg:mb-8 text-center">
        {t('login.title')}
      </h1>
      
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6" noValidate>
        <div className="space-y-2">
          <label 
            className="block text-white text-sm sm:text-base font-medium" 
            htmlFor="phone"
          >
            {t('phone.label')}
            <span className="text-red-300 ml-1" aria-label="required">*</span>
          </label>
          
          {/* Phone Input Group */}
          <div className="flex gap-2" dir="ltr">
            {/* Country Code Select */}
            <select
              value={countryCode}
              onChange={handleCountryChange}
              className="bg-white/90 rounded-lg px-1 py-2.5 w-[90px] sm:w-24 lg:w-28 text-sm lg:text-base text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:bg-white border-2 border-transparent min-h-[44px] sm:min-h-[48px] lg:min-h-[52px]"
              aria-label="Country code"
            >
              {countryCodes.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.flag} {country.code}
                </option>
              ))}
            </select>
            
            {/* Phone Input */}
            <div className="flex-1 relative">
              <input
                type="tel"
                id="phone"
                value={phoneNumber}
                onChange={handlePhoneChange}
                onBlur={handleInputBlur}
                placeholder={t('phone.placeholder')}
                className={getInputClasses()}
                dir="ltr"
                maxLength={expectedLength}
                aria-invalid={error ? 'true' : 'false'}
                aria-describedby={error ? 'phone-error' : 'phone-help'}
                disabled={isSubmitting}
              />
              
              {/* Character Counter */}
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-500 pointer-events-none">
                {phoneNumber.length}/{expectedLength}
              </div>
            </div>
          </div>
          
          {/* Help Text */}
          {/* {!error && !touched && (
            <p id="phone-help" className="text-blue-100 text-xs sm:text-sm flex items-start sm:items-center">
              <svg className="w-4 h-4 mr-1 flex-shrink-0 mt-0.5 sm:mt-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              {t('phone.help')}
            </p>
          )} */}
          
          {/* Error Message */}
          {error && touched && (
            <p id="phone-error" className="text-red-200 text-xs sm:text-sm flex items-start sm:items-center">
              <svg className="w-4 h-4 mr-1 flex-shrink-0 mt-0.5 sm:mt-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </p>
          )}
          
          {/* Success Message */}
          {isValid && phoneNumber && (
            <p className="text-green-200 text-xs sm:text-sm flex items-start sm:items-center">
              <svg className="w-4 h-4 mr-1 flex-shrink-0 mt-0.5 sm:mt-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              {t('phone.valid')}
            </p>
          )}
        </div>
        
        <button
          type="submit"
          disabled={!isValid || isSubmitting}
          className="w-full bg-white text-blue-600 rounded-lg py-3 px-4 font-semibold hover:bg-blue-50 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-h-[44px]"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {t('button.submitting')}
            </>
          ) : (
            t('button.continue')
          )}
        </button>
      </form>
    </div>
  );
}