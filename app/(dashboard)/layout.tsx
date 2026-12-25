
import type { ReactNode } from "react"

import AppHeader from "@/components/layout/Navbar/AppHeader"
import AppSidebar from "@/components/layout/Sidebar/AppSidebar"
import AppBottombar from "@/components/layout/Sidebar/AppBottombar"

export default function DashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      <AppSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader />

        <main className="min-h-0 flex-1 overflow-y-auto pb-20 md:pb-0">
          {children}
        </main>
      </div>

      <AppBottombar />
    </div>
  )
}
