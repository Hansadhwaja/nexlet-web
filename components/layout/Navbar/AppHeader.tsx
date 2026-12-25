"use client"

import { Bell } from "lucide-react"

import { Button } from "@/components/ui/button"
import UserAvatar from "@/components/common/Avatar/UserAvatar"

export default function AppHeader() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b px-6">
      <div>
        <p className="text-sm text-muted-foreground">Welcome back</p>
        <h1 className="text-lg font-semibold tracking-tight">
          Your Learning Space
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="relative"
          aria-label="Notifications"
        >
          <Bell className="size-5" />
          <span className="absolute top-2 right-2 size-2 rounded-full bg-primary" />
        </Button>

        <div className="flex items-center gap-3">
          <UserAvatar fallback="HB" className="size-9" />

          <div className="hidden sm:block">
            <p className="text-sm font-medium">Student</p>
            <p className="text-xs text-muted-foreground">Learner</p>
          </div>
        </div>
      </div>
    </header>
  )
}
