import { Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import PokemonArtwork from '@/components/pokemon-artwork';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="pokemon-page-background relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden bg-background p-5 sm:p-8">
            <div className="absolute -top-24 -left-24 size-80 rounded-full border-[44px] border-primary/5" />
            <div className="absolute -right-20 -bottom-36 size-96 rounded-full border-[50px] border-accent/15" />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
            >
                <PokemonArtwork
                    id={133}
                    name=""
                    width={170}
                    height={170}
                    loading="eager"
                    className="pokemon-float absolute top-[9%] right-[8%] w-28 opacity-35 sm:top-[12%] sm:right-[13%] sm:w-36"
                />
                <PokemonArtwork
                    id={172}
                    name=""
                    width={125}
                    height={125}
                    loading="eager"
                    className="pokemon-float absolute bottom-[8%] left-[7%] w-20 opacity-30 sm:bottom-[12%] sm:left-[15%] sm:w-28"
                />
            </div>
            <div className="relative z-10 w-full max-w-md">
                <div className="pokemon-shadow rounded-3xl border border-border bg-card p-6 sm:p-9">
                    <div className="flex flex-col gap-7">
                        <div className="flex flex-col items-center gap-5">
                            <Link
                                href={home()}
                                className="flex flex-col items-center gap-3 font-medium"
                            >
                                <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary">
                                    <AppLogoIcon className="size-10" />
                                </div>
                                <span className="text-sm font-bold tracking-tight">
                                    Pokédex Journey
                                </span>
                            </Link>

                            <div className="space-y-2 text-center">
                                <h1 className="text-2xl font-black tracking-tight">
                                    {title}
                                </h1>
                                <p className="mx-auto max-w-xs text-center text-sm leading-6 text-muted-foreground">
                                    {description}
                                </p>
                            </div>
                        </div>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
