'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useTranslation } from 'react-i18next';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

// Login form interface
interface LoginFormValues {
  email: string;
  password: string;
  rememberMe: boolean;
}

// API Response interface
interface LoginResponse {
  user?: {
    id: string;
    email: string;
    name?: string;
    role?: 'SUBSCRIBER' | 'DOCTOR' | 'RECEPTION';
  };
  message?: string;
  success?: boolean;
}

interface LoginComponentProps {
  onLoginSuccess?: (data: LoginResponse) => void;
  onForgotPassword?: () => void;
  isLoading?: boolean;
}

export default function LoginComponent({ 
  onLoginSuccess,
  onForgotPassword, 
  isLoading = false 
}: LoginComponentProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation schema
  const validationSchema = Yup.object({
    email: Yup.string()
      .email(t('validation.email.invalid', 'Invalid email address'))
      .required(t('validation.email.required', 'Email is required')),
    password: Yup.string()
      .min(6, t('validation.password.min', 'Password must be at least 6 characters'))
      .required(t('validation.password.required', 'Password is required')),
  });

  // Initial form values
  const initialValues: LoginFormValues = {
    email: '',
    password: '',
    rememberMe: false,
  };

  // API login function
  const loginUser = async (email: string, password: string): Promise<LoginResponse> => {
    const response = await fetch('http://localhost:3000/api/v0/auth/login', {
      method: 'POST',
      credentials: 'include', // Include cookies
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`);
    }
    return data;
  };

  const handleSubmit = async (values: LoginFormValues) => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await loginUser(values.email, values.password);
      
      // Store user data in localStorage/sessionStorage (no token needed - backend uses cookies)
      if (values.rememberMe && response.user) {
        localStorage.setItem('userData', JSON.stringify(response.user));
      } else if (response.user) {
        // Store in sessionStorage for session-only persistence
        sessionStorage.setItem('userData', JSON.stringify(response.user));
      }

      // Call the success callback with the response data
      if (onLoginSuccess) {
        onLoginSuccess(response);
      }

      // Route based on user role
      if (response.user?.role) {
        switch (response.user.role) {
          case 'SUBSCRIBER':
            router.push('/dashboard');
            break;
          case 'DOCTOR':
          case 'RECEPTION':
            // Temporarily route to login page as requested
            router.push('/login');
            break;
          default:
            setSubmitError('Invalid user role');
        }
      }

    } catch (error: any) {
      console.error('Login error:', error);
      setSubmitError(
        error?.message || 
        t('login.error.generic', 'Login failed. Please try again.')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-accent-50 to-primary-100 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="mt-6 text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
            {t('login.title', 'Welcome Back')}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600">
            {t('login.subtitle', 'Sign in to your account')}
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8">
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched }) => (
              <Form className="space-y-6">
                {/* Submit Error */}
                {submitError && (
                  <div className="bg-error-50 border border-error-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-error-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      <p className="text-sm text-error-700">{submitError}</p>
                    </div>
                  </div>
                )}

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                    {t('login.email.label', 'Email Address')}
                    <span className="text-error-500 ml-1">*</span>
                  </label>
                  <div className="relative">
                    <Field
                      type="email"
                      id="email"
                      name="email"
                      placeholder={t('login.email.placeholder', 'Enter your email')}
                      className={`
                        w-full px-4 py-3 rounded-lg border-2 transition-all duration-200
                        text-sm sm:text-base text-neutral-700 bg-white/90
                        focus:outline-none focus:bg-white placeholder-neutral-400
                        min-h-[48px] sm:min-h-[52px]
                        ${errors.email && touched.email
                          ? 'border-error-300 focus:border-error-500 focus:ring-2 focus:ring-error-200'
                          : 'border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 hover:border-neutral-300'
                        }
                      `}
                      disabled={isSubmitting || isLoading}
                    />
                    <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                  </div>
                  <ErrorMessage name="email" component="p" className="mt-2 text-sm text-error-600 flex items-center">
                    {(msg) => (
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {msg}
                      </span>
                    )}
                  </ErrorMessage>
                </div>

                {/* Password Field */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-neutral-700 mb-2">
                    {t('login.password.label', 'Password')}
                    <span className="text-error-500 ml-1">*</span>
                  </label>
                  <div className="relative">
                    <Field
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      name="password"
                      placeholder={t('login.password.placeholder', 'Enter your password')}
                      className={`
                        w-full px-4 py-3 pr-12 rounded-lg border-2 transition-all duration-200
                        text-sm sm:text-base text-neutral-700 bg-white/90
                        focus:outline-none focus:bg-white placeholder-neutral-400
                        min-h-[48px] sm:min-h-[52px]
                        ${errors.password && touched.password
                          ? 'border-error-300 focus:border-error-500 focus:ring-2 focus:ring-error-200'
                          : 'border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 hover:border-neutral-300'
                        }
                      `}
                      disabled={isSubmitting || isLoading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600 focus:outline-none"
                      tabIndex={-1}
                    >
                      {showPassword ? (
                        <EyeSlashIcon className="w-5 h-5" />
                      ) : (
                        <EyeIcon className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  <ErrorMessage name="password" component="p" className="mt-2 text-sm text-error-600 flex items-center">
                    {(msg) => (
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {msg}
                      </span>
                    )}
                  </ErrorMessage>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Field
                      type="checkbox"
                      id="rememberMe"
                      name="rememberMe"
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded transition-colors"
                    />
                    <label htmlFor="rememberMe" className="ml-2 block text-sm text-neutral-700">
                      {t('login.rememberMe', 'Remember me')}
                    </label>
                  </div>

                  {onForgotPassword && (
                    <button
                      type="button"
                      onClick={onForgotPassword}
                      className="text-sm text-primary-600 hover:text-primary-500 font-medium focus:outline-none focus:underline transition-colors"
                    >
                      {t('login.forgotPassword', 'Forgot password?')}
                    </button>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting || isLoading}
                  className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm sm:text-base font-medium text-white bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  {(isSubmitting || isLoading) ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      {t('login.signing', 'Signing in...')}
                    </>
                  ) : (
                    t('login.submit', 'Sign In')
                  )}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}