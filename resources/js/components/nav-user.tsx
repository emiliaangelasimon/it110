import { usePage } from '@inertiajs/react';
import { ChevronsUpDown } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from '@/components/ui/sidebar';
import { UserInfo } from '@/components/user-info';
import { UserMenuContent } from '@/components/user-menu-content';
import { useIsMobile } from '@/hooks/use-mobile';

export function NavUser() {
    const pageProps = usePage().props;
    const { auth } = pageProps;
    const favoriteCount = Array.isArray(pageProps.favorites)
        ? pageProps.favorites.length
        : null;
    const { state } = useSidebar();
    const isMobile = useIsMobile();

    if (!auth.user) {
        return null;
    }

    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <SidebarMenuButton
                            size="lg"
                            className="group h-auto min-h-16 rounded-xl border-[3px] border-[#222224] bg-white px-2 py-2 text-[#222224] shadow-[4px_4px_0_#222224] hover:bg-white data-[state=open]:bg-white"
                            data-test="sidebar-menu-button"
                        >
                            <div className="flex min-w-0 flex-1 flex-col">
                                <div className="flex min-w-0 items-center">
                                    <UserInfo user={auth.user} />
                                </div>
                                <span className="mt-0.5 truncate pl-10 text-[10px] font-bold tracking-wide text-[#3B4CCA] uppercase group-data-[collapsible=icon]:hidden">
                                    {favoriteCount === null
                                        ? 'Trainer card'
                                        : `${favoriteCount} Pokémon caught`}
                                </span>
                            </div>
                            <ChevronsUpDown className="ml-auto size-4 shrink-0 text-[#3B4CCA]" />
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
                        align="end"
                        side={
                            isMobile
                                ? 'bottom'
                                : state === 'collapsed'
                                  ? 'left'
                                  : 'bottom'
                        }
                    >
                        <UserMenuContent user={auth.user} />
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}
