"use client"

import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { Menu, Sun, Moon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useSidebar } from "@/components/layout/sidebar"

const PAGE_TITLES: Record<string, string> = {
  "/chat": "צ'אט",
  "/brain": "מוח",
  "/automations": "משימות",
  "/files": "קבצים",
  "/settings": "הגדרות",
  "/integrations": "אינטגרציות",
}

function getPageTitle(pathname: string): string {
  for (const [prefix, title] of Object.entries(PAGE_TITLES)) {
    if (pathname === prefix || pathname.startsWith(prefix + "/")) return title
  }
  return "Opero AI"
}

export function Header() {
  const pathname = usePathname()
  const { setTheme, theme } = useTheme()
  const { setMobileOpen } = useSidebar()

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm">
      <Button
        variant="ghost"
        size="icon-sm"
        className="md:hidden"
        onClick={() => setMobileOpen(true)}
        aria-label="פתח תפריט"
      >
        <Menu size={20} />
      </Button>

      <h1 className="flex-1 truncate text-lg font-semibold">
        {getPageTitle(pathname)}
      </h1>

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="החלף ערכת נושא"
          className="relative"
        >
          <Sun
            size={16}
            className="rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0"
          />
          <Moon
            size={16}
            className="absolute rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100"
          />
        </Button>

        <div className="mx-1 h-5 w-px bg-border" />

        <Button variant="ghost" size="sm" className="text-xs font-bold">
          HE
        </Button>
      </div>
    </header>
  )
}
