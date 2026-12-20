import { Link } from '@inertiajs/react';
import { FolderHeart, Heart, LayoutGrid } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { index as collections } from '@/routes/collections';
import { index as favorites } from '@/routes/favorites';
import { index as pokedex } from '@/routes/pokedex';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Pokédex',
        href: pokedex(),
        icon: LayoutGrid,
    },
    {
        title: 'Favorites',
        href: favorites(),
        icon: Heart,
    },
    {
        title: 'Collections',
        href: collections(),
        icon: FolderHeart,
    },
];

const footerNavItems: NavItem[] = [];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={pokedex()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
