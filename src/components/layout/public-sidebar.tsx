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
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { useSidebar } from '../ui/sidebar';

const menuItems = [
  { href: '/', label: 'Beranda', icon: Home },
  { href: '/about', label: 'Tentang Kami', icon: Info },
];

export function PublicSidebar() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const router = useRouter();


  const isActive = (href: string) => {
    // Special check for /login paths
    if (href.startsWith('/login') && pathname.startsWith('/login')) return true;
    return pathname === href;
  };

  const handleMenuClick = (href: string) => {
    router.push(href);
    setOpenMobile(false);
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Building2 className="h-8 w-8 text-primary" />
          <h1 className="font-headline text-2xl font-semibold text-primary">SIMZAKAT</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton 
                asChild 
                isActive={isActive(item.href)} 
                tooltip={item.label}
                onClick={() => handleMenuClick(item.href)}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
            <SidebarMenuItem>
                <SidebarMenuButton
                    asChild
                    isActive={isActive('/admin-login')}
                    tooltip="Admin Login"
                    onClick={() => handleMenuClick('/admin-login')}
                >
                    <Link href="/admin-login">
                        <LogIn />
                        <span>Admin Login</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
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
