import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import PokeballLogo from '@/components/pokedex/pokeball-logo';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="relative flex min-h-svh flex-col items-center justify-center gap-6 overflow-hidden bg-muted/40 bg-brand-glow px-4 py-10">
            <PokeballLogo
                className="pointer-events-none absolute -right-24 -bottom-24 size-[26rem] opacity-[0.05]"
                aria-hidden="true"
            />

            <div className="relative w-full max-w-md space-y-4">
                <Link
                    href={home()}
                    className="-ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60"
                    data-test="auth-back-home"
                >
                    <ArrowLeft className="size-4" aria-hidden="true" />
                    Back to the Pokédex
                </Link>

                {/* Taller inputs and buttons inside the card keep every control at least 44px. */}
                <div className="animate-fade-up rounded-2xl border bg-card p-6 shadow-xl shadow-primary/5 sm:p-8 [&_button[type=submit]]:h-11 [&_form_a]:inline-flex [&_form_a]:min-h-11 [&_form_a]:items-center [&_input:not([type=checkbox])]:h-11">
                    <div className="flex flex-col gap-8">
                        <div className="flex flex-col items-center gap-4">
                            <Link
                                href={home()}
                                className="flex flex-col items-center gap-3 rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
                            >
                                <PokeballLogo
                                    className="size-12 animate-wobble drop-shadow-sm"
                                    aria-hidden="true"
                                />
                                <span className="text-xl font-extrabold tracking-tight">
                                    Poké
                                    <span className="text-primary">dex</span>
                                </span>
                                <span className="sr-only">Pokédex home</span>
                            </Link>
                            <div className="space-y-2 text-center">
                                <h1 className="text-2xl font-bold tracking-tight">
                                    {title}
                                </h1>
                                <p className="text-center text-sm text-balance text-muted-foreground">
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
