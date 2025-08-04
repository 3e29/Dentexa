'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { protectRoute, useAuthVerify } from '../../../utlis/authVerify';
import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { UserManagementContainer } from '@/components/user-management/UserManagementContainer';

export default function Page() {
  const router = useRouter();
  const { user, loading, isAuthenticated } = useAuthVerify();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const checkAccess = async () => {
      const hasAccess = await protectRoute(['SUBSCRIBER']);
      setIsAuthorized(hasAccess);
      
      if (!hasAccess) {
        console.log('Access denied. User role:', user?.role);
      }
    };
    if (!loading) {
      checkAccess();
    }
  }, [loading, user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!isAuthorized || !isAuthenticated) {
    return null;
  }

  return (
    <SidebarProvider>
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <UserManagementContainer />
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}