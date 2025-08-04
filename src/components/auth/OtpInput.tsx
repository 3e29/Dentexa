'use client';

import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface OtpInputProps {
  onSubmit: (otp: string) => void;
  phoneNumber: string;
}

export default function OtpInput({ onSubmit, phoneNumber }: OtpInputProps) {
  const { t } = useTranslation();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (index: number, value: string) => {
    // Handle paste
    if (value.length > 1) {
      const digits = value.replace(/\D/g, '').split('').slice(0, 6);
      const newOtp = [...otp];
      digits.forEach((digit, i) => {
        if (i < 6) newOtp[i] = digit;
      });
      setOtp(newOtp);
      setError('');
      
      // Move focus to the next empty input or the last input
      const nextEmptyIndex = newOtp.findIndex((digit) => !digit);
      const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex;
      inputRefs.current[focusIndex]?.focus();
      return;
    }

    // Handle single digit input
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    // Automatically move to next input when a digit is entered
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Handle backspace
    if (e.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        // If current input is empty, move to previous input and clear it
        const newOtp = [...otp];
        newOtp[index - 1] = '';
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
      } else {
        // Clear current input
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      }
      e.preventDefault();
    }
    
    // Handle left arrow
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
      e.preventDefault();
    }
    
    // Handle right arrow
    if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
      e.preventDefault();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length !== 6) {
      setError(t('otp.error.length'));
      return;
    }
    onSubmit(otpValue);
  };

  const setRef = (index: number) => (el: HTMLInputElement | null) => {
    inputRefs.current[index] = el;
  };

  return (
    <div className="w-full">
      <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-4 sm:mb-6 lg:mb-8 text-center">
        {t('otp.title')}
      </h1>
      <p className="text-white text-center mb-4 lg:mb-6 text-sm lg:text-base">
        {t('otp.description')} {phoneNumber}
      </p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-white mb-4 text-center text-sm lg:text-base" htmlFor="otp-0">
            {t('otp.label')}
          </label>
          <div className="flex justify-center gap-2 lg:gap-3" dir="ltr">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={setRef(index)}
                type="text"
                inputMode="numeric"
                pattern="\d*"
                id={`otp-${index}`}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-center text-lg sm:text-xl lg:text-2xl rounded-lg bg-white/90 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:bg-white"
                maxLength={6}
                autoComplete="one-time-code"
                dir="ltr"
              />
            ))}
          </div>
          {error && (
            <p className="text-red-200 mt-2 text-sm text-center">{error}</p>
          )}
        </div>
        <button
          type="submit"
          className="w-full bg-white text-blue-600 rounded-lg py-2.5 lg:py-3 px-4 font-semibold hover:bg-blue-50 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600 text-sm lg:text-base"
        >
          {t('button.verify')}
        </button>
      </form>
    </div>
  );
} 