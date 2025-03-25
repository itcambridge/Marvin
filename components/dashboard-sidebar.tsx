"use client"

import { Music, Users, BarChart3, Vote, Layers, Youtube, Twitter, Instagram, Disc3, History } from "lucide-react"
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
  return (
    <Sidebar className="border-r border-purple-500/30 bg-purple-950">
      <SidebarHeader className="flex items-center justify-center py-6">
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-2">
            <Disc3 className="h-8 w-8 text-green-400" />
            <span className="text-2xl font-bold text-green-400">MARVIN</span>
          </div>
          <span className="text-xs text-purple-300">The Push Collective</span>
        </div>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive>
              <a href="#" className="text-white hover:bg-purple-800">
                <Layers />
                <span>Dashboard</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <a href="#" className="text-white hover:bg-purple-800">
                <History />
                <span>Logs</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <a href="#" className="text-white hover:bg-purple-800">
                <Music />
                <span>Music Content</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <a href="#" className="text-white hover:bg-purple-800">
                <Users />
                <span>Agents</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <a href="#" className="text-white hover:bg-purple-800">
                <BarChart3 />
                <span>Analytics</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <a href="#" className="text-white hover:bg-purple-800">
                <Vote />
                <span>Governance</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarSeparator />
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

