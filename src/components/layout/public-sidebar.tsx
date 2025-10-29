'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, Info, Building2, LogIn } from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
  useSidebar,
  type SidebarProps,
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';

const menuItems = [
  { href: '/', label: 'Beranda', icon: Home },
  { href: '/about', label: 'Tentang Kami', icon: Info },
];

export function PublicSidebar({collapsible}: {collapsible?: SidebarProps["collapsible"]}) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const router = useRouter();


  const isActive = (href: string) => {
    return pathname === href;
  };

  const handleMenuClick = (href: string) => {
    router.push(href);
    setOpenMobile(false);
  }

  return (
    <Sidebar collapsible={collapsible}>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2 p-2 text-primary">
          <Building2 className="h-8 w-8" />
          <h1 className="font-headline text-2xl font-semibold">SIMZAKAT</h1>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton 
                isActive={isActive(item.href)} 
                tooltip={item.label}
                onClick={() => handleMenuClick(item.href)}
              >
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Separator className="my-2" />
        <div className="p-4">
          <p className="text-xs text-muted-foreground">&copy; 2024 SIMZAKAT Digital</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
