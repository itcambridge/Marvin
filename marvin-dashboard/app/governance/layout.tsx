"use client"

import { SidebarProvider } from "@/components/ui/sidebar"
import DashboardSidebar from "@/components/dashboard-sidebar"
import DashboardHeader from "@/components/dashboard-header"

export default function GovernanceLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <div 
        className="flex h-screen w-full overflow-hidden"
        style={{
          backgroundImage: 'url("/images/ppnew2.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          position: 'relative',
        }}
      >
        <div 
          className="absolute inset-0 bg-background/10"
          style={{ backdropFilter: 'blur(1px)' }}
        ></div>
        <div className="flex w-full h-full" style={{ position: 'relative', zIndex: 1 }}>
          <DashboardSidebar />
          <div className="flex flex-1 flex-col overflow-hidden">
            <DashboardHeader />
            <main className="flex-1 overflow-auto">
              {children}
            </main>
          </div>
        </div>
      </div>
    </SidebarProvider>
  )
}
