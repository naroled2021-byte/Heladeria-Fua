"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lock, ShieldAlert } from "lucide-react";
import { NAV_ITEMS } from "@/lib/nav";
import { Badge } from "@/components/ui/badge";
import { BRAND } from "@/lib/brand";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function AppSidebar({ permissions }: { permissions: string[] }) {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        {/* Logo grande con la barra abierta; ícono chico cuando se colapsa */}
        <div className="flex flex-col items-center gap-0.5 px-2 pt-2 pb-1 group-data-[collapsible=icon]:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BRAND.logo} alt={BRAND.name} className="h-20 w-auto object-contain drop-shadow-md" />
          <span className="text-xs font-medium text-sidebar-foreground/85">Panel de gestión</span>
        </div>
        <div className="hidden size-8 overflow-hidden rounded-xl bg-white/15 group-data-[collapsible=icon]:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BRAND.logo} alt={BRAND.name} className="size-full object-contain" />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/75">Módulos</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                const hasPermission = !item.permission || permissions.includes(item.permission);
                const isUnlocked = item.available && hasPermission;
                const reason = !item.available ? "próximamente" : "sin permiso";

                const content = (
                  <>
                    <item.icon />
                    <span>{item.label}</span>
                    {!isUnlocked && (
                      <Badge
                        variant="secondary"
                        className="ml-auto h-5 gap-1 px-1.5 text-[10px] group-data-[collapsible=icon]:hidden"
                      >
                        {item.available ? <ShieldAlert className="size-2.5" /> : <Lock className="size-2.5" />}
                      </Badge>
                    )}
                  </>
                );

                return (
                  <SidebarMenuItem key={item.href}>
                    {isUnlocked ? (
                      <SidebarMenuButton
                        render={<Link href={item.href} />}
                        isActive={isActive}
                        tooltip={item.label}
                        className="font-medium hover:bg-white/15 hover:text-white data-active:bg-white data-active:font-semibold data-active:text-sidebar-accent-foreground data-active:shadow-sm"
                      >
                        {content}
                      </SidebarMenuButton>
                    ) : (
                      <SidebarMenuButton
                        disabled
                        tooltip={`${item.label} — ${reason}`}
                        className="opacity-50 cursor-not-allowed"
                      >
                        {content}
                      </SidebarMenuButton>
                    )}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
