'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  HeartHandshake,
  ArrowRightLeft,
  FileText,
  Building2,
  Settings,
  Gift,
  ImageIcon,
  FileEdit,
} from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
  type SidebarProps,
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/transactions', label: 'Transaksi', icon: ArrowRightLeft },
  { href: '/donations', label: 'Donasi Publik', icon: Gift },
  { href: '/muzakki', label: 'Muzakki', icon: Users },
  { href: '/mustahik', label: 'Mustahik', icon: HeartHandshake },
  { href: '/reports', label: 'Laporan', icon: FileText },
];

const editorItems = [
    { href: '/about-editor', label: 'Editor \'Tentang Kami\'', icon: FileEdit },
    { href: '/content-editor', label: 'Editor Konten', icon: FileEdit },
    { href: '/images', label: 'Gambar Situs', icon: ImageIcon },
]

const settingsItems = [
    { href: '/settings', label: 'Pengaturan', icon: Settings },
]

export function AppSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    // Handle special case for nested routes
    if (href === '/transactions' || href.includes('-editor')) {
        return pathname.startsWith(href);
    }
    return pathname === href;
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Building2 className="h-8 w-8 text-primary" />
          <h1 className="font-headline text-2xl font-semibold text-primary">SIMZAKAT</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <p className="px-4 py-2 text-xs font-semibold text-muted-foreground">MENU UTAMA</p>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton asChild isActive={isActive(item.href)} tooltip={item.label}>
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        
        <Separator className="my-4" />
        <p className="px-4 py-2 text-xs font-semibold text-muted-foreground">KONTEN SITUS</p>
         <SidebarMenu>
          {editorItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton asChild isActive={isActive(item.href)} tooltip={item.label}>
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        <Separator className="my-4" />
        <p className="px-4 py-2 text-xs font-semibold text-muted-foreground">SISTEM</p>
         <SidebarMenu>
          {settingsItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton asChild isActive={isActive(item.href)} tooltip={item.label}>
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Separator className="my-2" />
        <div className="p-4">
          <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} SIMZAKAT Digital</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
