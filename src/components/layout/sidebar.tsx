"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  MessageSquare,
  Brain,
  Zap,
  FolderOpen,
  Settings,
  Fingerprint,
  Database,
  BookOpen,
  Puzzle,
  MessageCircle,
  Send,
  Globe,
  ChevronDown,
  PanelRightClose,
  PanelRightOpen,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip"
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet"

type SidebarContextValue = {
  collapsed: boolean
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>
  mobileOpen: boolean
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null)

export function useSidebar() {
  const ctx = React.useContext(SidebarContext)
  if (!ctx) throw new Error("useSidebar must be used within <SidebarProvider>")
  return ctx
}

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)

  const value = React.useMemo(
    () => ({ collapsed, setCollapsed, mobileOpen, setMobileOpen }),
    [collapsed, mobileOpen],
  )

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  )
}

interface NavChild {
  label: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  href: string
}

interface NavItemDef {
  label: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  href?: string
  children?: NavChild[]
}

const NAV_ITEMS: NavItemDef[] = [
  { label: "צ'אט", icon: MessageSquare, href: "/chat" },
  {
    label: "מוח",
    icon: Brain,
    children: [
      { label: "זהות", icon: Fingerprint, href: "/brain?tab=identity" },
      { label: "זיכרון", icon: Database, href: "/brain?tab=memory" },
      { label: "ידע", icon: BookOpen, href: "/brain?tab=knowledge" },
      { label: "אינטגרציות", icon: Puzzle, href: "/integrations" },
    ],
  },
  { label: "משימות", icon: Zap, href: "/automations" },
  { label: "קבצים", icon: FolderOpen, href: "/files" },
  { label: "הגדרות", icon: Settings, href: "/settings" },
]

interface ChannelDef {
  label: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  color: string
  active: boolean
}

const CHANNELS: ChannelDef[] = [
  { label: "WhatsApp", icon: MessageCircle, color: "text-whatsapp", active: false },
  { label: "Telegram", icon: Send, color: "text-blue-500", active: false },
  { label: "Web Chat", icon: Globe, color: "text-brand", active: true },
]

function isRouteActive(href: string, pathname: string) {
  const path = href.split("?")[0]
  if (path === "/") return pathname === "/"
  return pathname === path || pathname.startsWith(path + "/")
}

function NavLink({
  item,
  collapsed,
  active,
}: {
  item: { label: string; icon: React.ComponentType<{ size?: number; className?: string }>; href: string }
  collapsed: boolean
  active: boolean
}) {
  const Icon = item.icon

  const classes = cn(
    "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
    active
      ? "bg-sidebar-accent text-brand"
      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
    collapsed && "justify-center px-0",
  )

  if (collapsed) {
    return (
      <Tooltip>
        <TooltipTrigger
          render={<Link href={item.href} className={classes} />}
        >
          <Icon size={20} className="shrink-0" />
        </TooltipTrigger>
        <TooltipContent side="left">{item.label}</TooltipContent>
      </Tooltip>
    )
  }

  return (
    <Link href={item.href} className={classes}>
      <Icon size={20} className="shrink-0" />
      <span className="truncate">{item.label}</span>
    </Link>
  )
}

function ExpandableNav({
  item,
  collapsed,
  pathname,
}: {
  item: NavItemDef & { children: NavChild[] }
  collapsed: boolean
  pathname: string
}) {
  const isChildActive = item.children.some((c) => isRouteActive(c.href, pathname))
  const [open, setOpen] = React.useState(isChildActive)
  const Icon = item.icon

  const classes = cn(
    "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
    isChildActive
      ? "bg-sidebar-accent text-brand"
      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
    collapsed && "justify-center px-0",
  )

  if (collapsed) {
    return (
      <Tooltip>
        <TooltipTrigger
          render={<Link href="/brain" className={classes} />}
        >
          <Icon size={20} className="shrink-0" />
        </TooltipTrigger>
        <TooltipContent side="left">{item.label}</TooltipContent>
      </Tooltip>
    )
  }

  return (
    <div>
      <button type="button" onClick={() => setOpen((v) => !v)} className={classes}>
        <Icon size={20} className="shrink-0" />
        <span className="flex-1 truncate text-start">{item.label}</span>
        <ChevronDown
          size={16}
          className={cn("shrink-0 transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      <div
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="mt-1 flex flex-col gap-0.5 pe-2 ps-9">
            {item.children.map((child) => {
              const ChildIcon = child.icon
              const childActive = isRouteActive(child.href, pathname)
              return (
                <Link
                  key={child.href}
                  href={child.href}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm transition-colors",
                    childActive
                      ? "bg-sidebar-accent font-medium text-brand"
                      : "text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                  )}
                >
                  <ChildIcon size={16} className="shrink-0" />
                  <span className="truncate">{child.label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function ChannelItem({
  channel,
  collapsed,
}: {
  channel: ChannelDef
  collapsed: boolean
}) {
  const Icon = channel.icon

  const iconEl = (
    <div className="relative shrink-0">
      <Icon size={18} className={channel.color} />
      {channel.active && (
        <span className="absolute -end-0.5 -top-0.5 size-2 rounded-full bg-success ring-2 ring-sidebar" />
      )}
    </div>
  )

  const classes = cn(
    "flex items-center gap-3 rounded-xl px-3 py-1.5 text-sm cursor-pointer transition-colors",
    "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground",
    collapsed && "justify-center px-0",
  )

  if (collapsed) {
    return (
      <Tooltip>
        <TooltipTrigger className={classes}>
          {iconEl}
        </TooltipTrigger>
        <TooltipContent side="left">{channel.label}</TooltipContent>
      </Tooltip>
    )
  }

  return (
    <div className={classes}>
      {iconEl}
      <span className="truncate">{channel.label}</span>
    </div>
  )
}

function SidebarBody({
  collapsed,
  onToggle,
}: {
  collapsed: boolean
  onToggle?: () => void
}) {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col">
      <div
        className={cn(
          "flex shrink-0",
          collapsed
            ? "flex-col items-center gap-2 px-2 py-4"
            : "items-center gap-3 px-4 py-5",
        )}
      >
        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <text
              x="50%"
              y="55%"
              dominantBaseline="middle"
              textAnchor="middle"
              fill="white"
              fontSize="14"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              O
            </text>
          </svg>
        </div>
        {!collapsed && (
          <span className="text-xl font-bold text-brand">Opero</span>
        )}
        {onToggle && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onToggle}
            className={cn(!collapsed && "ms-auto")}
            aria-label={collapsed ? "הרחב תפריט" : "כווץ תפריט"}
          >
            {collapsed ? <PanelRightOpen size={16} /> : <PanelRightClose size={16} />}
          </Button>
        )}
      </div>

      <Separator className="bg-sidebar-border" />

      <ScrollArea className="flex-1">
        <nav className="flex flex-col gap-1 px-3 py-3">
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <ExpandableNav
                key={item.label}
                item={item as NavItemDef & { children: NavChild[] }}
                collapsed={collapsed}
                pathname={pathname}
              />
            ) : (
              <NavLink
                key={item.label}
                item={item as NavItemDef & { href: string }}
                collapsed={collapsed}
                active={isRouteActive(item.href!, pathname)}
              />
            ),
          )}
        </nav>
      </ScrollArea>

      <div className="shrink-0 px-3 pb-4">
        <Separator className="mb-3 bg-sidebar-border" />
        {!collapsed && (
          <p className="mb-2 px-3 text-xs font-medium text-sidebar-foreground/50">
            ערוצים
          </p>
        )}
        <div className="flex flex-col gap-0.5">
          {CHANNELS.map((ch) => (
            <ChannelItem key={ch.label} channel={ch} collapsed={collapsed} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function Sidebar() {
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useSidebar()
  const pathname = usePathname()

  React.useEffect(() => {
    setMobileOpen(false)
  }, [pathname, setMobileOpen])

  return (
    <>
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 border-s border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-300 md:block",
          collapsed ? "w-16" : "w-[280px]",
        )}
      >
        <SidebarBody
          collapsed={collapsed}
          onToggle={() => setCollapsed((v) => !v)}
        />
      </aside>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="right"
          className="w-[280px] bg-sidebar text-sidebar-foreground p-0"
          showCloseButton={false}
        >
          <SheetTitle className="sr-only">תפריט ניווט</SheetTitle>
          <SidebarBody collapsed={false} />
        </SheetContent>
      </Sheet>
    </>
  )
}
