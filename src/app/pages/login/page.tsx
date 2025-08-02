'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import PhoneInput from '../../components/PhoneInput';
import OtpInput from '../../components/OtpInput';
import LanguageSelector from '../../components/LanguageSelector';

export default function LoginPage() {
  const { t } = useTranslation();
  const [showOtp, setShowOtp] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');

  const handlePhoneSubmit = (phone: string) => {
    setPhoneNumber(phone);
    setShowOtp(true);
    // API call will be added here later
  };

  const handleOtpSubmit = (otp: string) => {
    // API call will be added here later
    console.log('OTP submitted:', otp);
  };

  return (
    <main className="flex flex-col lg:flex-row min-h-screen">
      {/* Form side */}
      <div className="w-full lg:w-1/2 min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700">
        <div className="w-full max-w-[420px] backdrop-blur-sm bg-white/10 p-4 sm:p-6 lg:p-8 rounded-xl shadow-2xl relative">
          <div className="absolute top-4 right-4 z-10">
            <LanguageSelector />
          </div>
          {!showOtp ? (
            <PhoneInput onSubmit={handlePhoneSubmit} />
          ) : (
            <OtpInput onSubmit={handleOtpSubmit} phoneNumber={phoneNumber} />
          )}
        </div>
      </div>
      
      {/* Image side - hidden on mobile/tablet */}
      <div className="hidden lg:flex w-1/2 bg-gray-50">
        {/* Placeholder for the image that will be added later */}
        <div className="w-full h-full flex items-center justify-center text-gray-400">
          {t('image.placeholder')}
        </div>
      </div>
    </main>
  );
} 