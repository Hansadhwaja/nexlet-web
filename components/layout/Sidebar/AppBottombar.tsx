"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Compass,
  Settings,
} from "lucide-react"

import { cn } from "@/lib/utils"

const navItems = [
  {
    title: "Home",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Circles",
    href: "/circles",
    icon: Users,
  },
  {
    title: "Sessions",
    href: "/sessions",
    icon: BookOpen,
  },
  {
    title: "Explore",
    href: "/explore",
    icon: Compass,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
]

const AppBottombar = () => {
  const pathname = usePathname()

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border/70 bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
      <div className="mx-auto grid h-16 grid-cols-5">
        {navItems.map((item) => {
          const Icon = item.icon

          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`))

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon
                className={cn(
                  "size-5 transition-transform",
                  isActive && "scale-110"
                )}
              />

              <span>{item.title}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export default AppBottombar
