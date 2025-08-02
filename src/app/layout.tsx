'use client';

import './globals.css';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import '../../utlis/i18n';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  return (
    <html lang={i18n.language}>
      <body>{children}</body>
    </html>
  );
}
