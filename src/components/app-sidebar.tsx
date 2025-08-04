"use client"
import { withAuthVerification } from '../../utlis/authVerify';
import * as React from "react"
import { usePathname, useRouter } from 'next/navigation'

import {
  ArrowUpCircleIcon,
  BarChartIcon,
  CameraIcon,
  ClipboardListIcon,
  DatabaseIcon,
  FileCodeIcon,
  FileIcon,
  FileTextIcon,
  FolderIcon,
  HelpCircleIcon,
  LayoutDashboardIcon,
  ListIcon,
  SearchIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react"

import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()
  const router = useRouter()

  // Helper function to check if a link is active
  const isLinkActive = (url: string) => {
    if (url === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(url)
  }

  // Secure navigation function
  const handleNavigation = async (url: string) => {
    await withAuthVerification(() => {
      router.push(url)
    })
  }

  const data = {
    user: {
      name: "shadcn",
      email: "m@example.com",
      avatar: "/avatars/shadcn.jpg",
    },
    navMain: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboardIcon,
        isActive: isLinkActive("/dashboard"),
        onClick: () => handleNavigation("/dashboard")
      },
      {
        title: "Lifecycle",
        url: "/lifecycle",
        icon: ListIcon,
        isActive: isLinkActive("/lifecycle"),
        onClick: () => handleNavigation("/lifecycle")
      },
      {
        title: "Analytics",
        url: "/analytics",
        icon: BarChartIcon,
        isActive: isLinkActive("/analytics"),
        onClick: () => handleNavigation("/analytics")
      },
      {
        title: "Projects",
        url: "/projects",
        icon: FolderIcon,
        isActive: isLinkActive("/projects"),
        onClick: () => handleNavigation("/projects")
      },
      {
        title: "User Management",
        url: "/dashboard/users",
        icon: UsersIcon,
        isActive: isLinkActive("/dashboard/users"),
        onClick: () => handleNavigation("/dashboard/users")
      },
    ],
    navClouds: [
      {
        title: "Capture",
        icon: CameraIcon,
        url: "/capture",
        isActive: isLinkActive("/capture"),
        onClick: () => handleNavigation("/capture"),
        items: [
          {
            title: "Active Proposals",
            url: "/capture/active",
            isActive: isLinkActive("/capture/active"),
            onClick: () => handleNavigation("/capture/active")
          },
          {
            title: "Archived",
            url: "/capture/archived",
            isActive: isLinkActive("/capture/archived"),
            onClick: () => handleNavigation("/capture/archived")
          },
        ],
      },
      {
        title: "Proposal",
        icon: FileTextIcon,
        url: "/proposal",
        isActive: isLinkActive("/proposal"),
        onClick: () => handleNavigation("/proposal"),
        items: [
          {
            title: "Active Proposals",
            url: "/proposal/active",
            isActive: isLinkActive("/proposal/active"),
            onClick: () => handleNavigation("/proposal/active")
          },
          {
            title: "Archived",
            url: "/proposal/archived",
            isActive: isLinkActive("/proposal/archived"),
            onClick: () => handleNavigation("/proposal/archived")
          },
        ],
      },
      {
        title: "Prompts",
        icon: FileCodeIcon,
        url: "/prompts",
        isActive: isLinkActive("/prompts"),
        onClick: () => handleNavigation("/prompts"),
        items: [
          {
            title: "Active Proposals",
            url: "/prompts/active",
            isActive: isLinkActive("/prompts/active"),
            onClick: () => handleNavigation("/prompts/active")
          },
          {
            title: "Archived",
            url: "/prompts/archived",
            isActive: isLinkActive("/prompts/archived"),
            onClick: () => handleNavigation("/prompts/archived")
          },
        ],
      },
    ],
    navSecondary: [
      {
        title: "Settings",
        url: "/settings",
        icon: SettingsIcon,
        isActive: isLinkActive("/settings"),
        onClick: () => handleNavigation("/settings")
      },
      {
        title: "Get Help",
        url: "/help",
        icon: HelpCircleIcon,
        isActive: isLinkActive("/help"),
        onClick: () => handleNavigation("/help")
      },
      {
        title: "Search",
        url: "/search",
        icon: SearchIcon,
        isActive: isLinkActive("/search"),
        onClick: () => handleNavigation("/search")
      },
    ],
    documents: [
      {
        name: "Data Library",
        url: "/data-library",
        icon: DatabaseIcon,
        isActive: isLinkActive("/data-library"),
        onClick: () => handleNavigation("/data-library")
      },
      {
        name: "Reports",
        url: "/reports",
        icon: ClipboardListIcon,
        isActive: isLinkActive("/reports"),
        onClick: () => handleNavigation("/reports")
      },
      {
        name: "Word Assistant",
        url: "/word-assistant",
        icon: FileIcon,
        isActive: isLinkActive("/word-assistant"),
        onClick: () => handleNavigation("/word-assistant")
      },
    ],
  }

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a 
                href="#" 
                onClick={(e) => {
                  e.preventDefault()
                  handleNavigation("/")
                }}
              >
                <ArrowUpCircleIcon className="h-5 w-5" />
                <span className="text-base font-semibold">Acme Inc.</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}