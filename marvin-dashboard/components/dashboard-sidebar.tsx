"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Music, Users, BarChart3, Vote, Layers, Youtube, Twitter, Instagram, Disc3, History, Code } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
} from "@/components/ui/sidebar"

export default function DashboardSidebar() {
  const pathname = usePathname()

  const menuItems = [
    { href: '/', icon: <Layers />, label: 'Dashboard' },
    { href: '/logs', icon: <History />, label: 'Logs' },
    { href: '/music', icon: <Music />, label: 'Music Content' },
    { href: '/agents', icon: <Users />, label: 'Agents' },
    { href: '/analytics', icon: <BarChart3 />, label: 'Analytics' },
    { href: '/governance', icon: <Vote />, label: 'Governance' },
    { href: '/live-code', icon: <Code />, label: 'Live Code' },
  ]

  return (
    <Sidebar className="border-r border-purple-500/30 bg-purple-800/30 backdrop-blur-md shadow-[0_0_15px_rgba(139,92,246,0.2)]">
      <SidebarHeader className="flex items-center justify-center py-6">
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-2">
            <Disc3 className="h-8 w-8 text-green-400" />
            <span className="text-2xl font-bold text-green-400">MARVIN</span>
          </div>
          <span className="text-xs text-purple-300">The Push Collective</span>
        </div>
      </SidebarHeader>
      <SidebarSeparator className="bg-purple-500/30" />
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} className="w-full">
                <SidebarMenuButton 
                  className="text-white hover:bg-purple-600/30 w-full"
                  isActive={pathname === item.href}
                  style={pathname === item.href ? { backgroundColor: 'rgba(139, 92, 246, 0.3)', backdropFilter: 'blur(4px)' } : undefined}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarSeparator className="bg-purple-500/30" />
      <SidebarFooter className="p-4">
        <div className="flex justify-center space-x-4">
          <a href="#" className="text-purple-300 hover:text-green-400">
            <Youtube className="h-5 w-5" />
          </a>
          <a href="#" className="text-purple-300 hover:text-green-400">
            <Twitter className="h-5 w-5" />
          </a>
          <a href="#" className="text-purple-300 hover:text-green-400">
            <Instagram className="h-5 w-5" />
          </a>
        </div>
        <div className="mt-4 text-center text-xs text-purple-300">Marvin Crew Orchestrator v1.0</div>
      </SidebarFooter>
    </Sidebar>
  )
}
