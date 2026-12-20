import { Link, usePage } from '@inertiajs/react';
import { FolderHeart, Heart, LayoutGrid, Menu, Moon, Sun } from 'lucide-react';
import type { ReactNode } from 'react';
import ApiStatusBanner from '@/components/pokedex/api-status-banner';
import PokeballLogo from '@/components/pokedex/pokeball-logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { UserMenuContent } from '@/components/user-menu-content';
import { useAppearance } from '@/hooks/use-appearance';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { useInitials } from '@/hooks/use-initials';
import { cn } from '@/lib/utils';
import { home, login, register } from '@/routes';
import { index as collectionsIndex } from '@/routes/collections';
import { index as favoritesIndex } from '@/routes/favorites';
import { index as pokedexIndex } from '@/routes/pokedex';
import type { NavItem, User } from '@/types';

const navItems: NavItem[] = [
    { title: 'Pokédex', href: pokedexIndex(), icon: LayoutGrid },
    { title: 'Favorites', href: favoritesIndex(), icon: Heart },
    { title: 'Collections', href: collectionsIndex(), icon: FolderHeart },
];

const year = new Date().getFullYear();

/** The public-facing shell the Pokédex pages share; auth and settings keep their own. */
export default function PublicLayout({ children }: { children: ReactNode }) {
    const page = usePage();
    // Guests have no user even though the shared type says there always is one.
    const user = page.props.auth.user as User | null;
    const stale = page.props.apiStatus.stale;

    const { isCurrentOrParentUrl } = useCurrentUrl();
    const getInitials = useInitials();
    const { resolvedAppearance, updateAppearance } = useAppearance();

    function toggleTheme() {
        updateAppearance(resolvedAppearance === 'dark' ? 'light' : 'dark');
    }

    return (
        <div className="flex min-h-screen flex-col bg-background">
            <a
                href="#main"
                className="sr-only z-[60] rounded-md bg-primary px-3 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
            >
                Skip to content
            </a>

            <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
                <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:px-6">
                    {/* Mobile menu */}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="-ml-2 size-11 md:hidden"
                                aria-label="Open menu"
                            >
                                <Menu className="size-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-[300px] p-0">
                            <SheetHeader className="border-b p-5 text-left">
                                <SheetTitle className="flex items-center gap-2">
                                    <PokeballLogo
                                        className="size-7"
                                        aria-hidden="true"
                                    />
                                    Pokédex
                                </SheetTitle>
                                <SheetDescription className="sr-only">
                                    Site navigation
                                </SheetDescription>
                            </SheetHeader>
                            <nav
                                className="flex flex-col gap-1 p-3"
                                aria-label="Mobile"
                            >
                                {navItems.map((item) => (
                                    <SheetClose asChild key={item.title}>
                                        <Link
                                            href={item.href}
                                            className={cn(
                                                'flex min-h-11 items-center gap-3 rounded-lg px-3 text-base font-medium transition-colors hover:bg-accent',
                                                isCurrentOrParentUrl(
                                                    item.href,
                                                ) &&
                                                    'bg-primary/10 text-primary',
                                            )}
                                        >
                                            {item.icon && (
                                                <item.icon
                                                    className="size-5"
                                                    aria-hidden="true"
                                                />
                                            )}
                                            {item.title}
                                        </Link>
                                    </SheetClose>
                                ))}
                            </nav>
                            {!user && (
                                <div className="mt-2 flex flex-col gap-2 p-3">
                                    <SheetClose asChild>
                                        <Button
                                            asChild
                                            size="lg"
                                            className="min-h-11"
                                        >
                                            <Link href={register()}>
                                                Create account
                                            </Link>
                                        </Button>
                                    </SheetClose>
                                    <SheetClose asChild>
                                        <Button
                                            asChild
                                            variant="outline"
                                            size="lg"
                                            className="min-h-11"
                                        >
                                            <Link href={login()}>Log in</Link>
                                        </Button>
                                    </SheetClose>
                                </div>
                            )}
                        </SheetContent>
                    </Sheet>

                    <Link
                        href={home()}
                        className="group flex min-h-11 items-center gap-2 rounded-md py-1 pr-2 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                    >
                        <PokeballLogo
                            className="size-8 transition-transform group-hover:rotate-[20deg] motion-reduce:transition-none"
                            aria-hidden="true"
                        />
                        <span className="text-lg font-extrabold tracking-tight">
                            Poké<span className="text-primary">dex</span>
                        </span>
                    </Link>

                    {/* Desktop nav */}
                    <nav
                        className="ml-6 hidden items-center gap-1 md:flex"
                        aria-label="Main"
                    >
                        {navItems.map((item) => {
                            const current = isCurrentOrParentUrl(item.href);

                            return (
                                <Link
                                    key={item.title}
                                    href={item.href}
                                    aria-current={current ? 'page' : undefined}
                                    className={cn(
                                        'relative flex h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none',
                                        current &&
                                            'text-foreground after:absolute after:inset-x-3 after:-bottom-[9px] after:h-0.5 after:rounded-full after:bg-primary',
                                    )}
                                >
                                    {item.icon && (
                                        <item.icon
                                            className="size-4"
                                            aria-hidden="true"
                                        />
                                    )}
                                    {item.title}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="ml-auto flex items-center gap-1 sm:gap-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="size-11"
                            aria-label={
                                resolvedAppearance === 'dark'
                                    ? 'Switch to light mode'
                                    : 'Switch to dark mode'
                            }
                            data-test="theme-toggle"
                            onClick={toggleTheme}
                        >
                            {resolvedAppearance === 'dark' ? (
                                <Sun className="size-5" />
                            ) : (
                                <Moon className="size-5" />
                            )}
                        </Button>

                        {user ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        className="size-11 rounded-full p-0"
                                        aria-label="Account menu"
                                    >
                                        <Avatar className="size-9 overflow-hidden rounded-full">
                                            {user.avatar && (
                                                <AvatarImage
                                                    src={user.avatar}
                                                    alt={user.name}
                                                />
                                            )}
                                            <AvatarFallback className="bg-primary/10 font-semibold text-primary">
                                                {getInitials(user.name)}
                                            </AvatarFallback>
                                        </Avatar>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                    align="end"
                                    className="w-56"
                                >
                                    <UserMenuContent user={user} />
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <>
                                <Button
                                    asChild
                                    variant="ghost"
                                    className="hidden min-h-11 sm:inline-flex"
                                >
                                    <Link href={login()}>Log in</Link>
                                </Button>
                                <Button asChild className="min-h-11">
                                    <Link href={register()}>Sign up</Link>
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {stale && <ApiStatusBanner />}

            <main id="main" className="flex-1">
                {children}
            </main>

            <footer className="border-t bg-muted/30">
                <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
                        <PokeballLogo className="size-6" aria-hidden="true" />
                        <span className="font-semibold text-foreground">
                            Pokédex
                        </span>
                        <span>&copy; {year}</span>
                    </div>
                    <p className="max-w-xl text-pretty">
                        Data and artwork come from{' '}
                        <a
                            href="https://pokeapi.co"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
                        >
                            PokéAPI
                        </a>
                        . Pokémon and Pokémon character names are trademarks of
                        Nintendo; this is an unofficial fan project.
                    </p>
                </div>
            </footer>
        </div>
    );
}
