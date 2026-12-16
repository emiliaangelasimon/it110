import * as React from 'react';
import PokemonBackdrop from '@/components/pokemon-backdrop';
import { SidebarInset } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import type { AppVariant } from '@/types';

type Props = React.ComponentProps<'main'> & {
    variant?: AppVariant;
};

export function AppContent({
    variant = 'sidebar',
    children,
    className,
    ...props
}: Props) {
    if (variant === 'sidebar') {
        return (
            <SidebarInset
                {...props}
                className={cn(
                    'pokemon-page-background relative isolate',
                    className,
                )}
            >
                <PokemonBackdrop />
                <div className="relative z-10 flex min-h-0 flex-1 flex-col">
                    {children}
                </div>
            </SidebarInset>
        );
    }

    return (
        <main
            className={cn(
                'pokemon-page-background relative isolate mx-auto flex h-full w-full max-w-7xl flex-1 flex-col gap-4 rounded-xl',
                className,
            )}
            {...props}
        >
            <PokemonBackdrop />
            <div className="relative z-10 flex min-h-0 flex-1 flex-col">
                {children}
            </div>
        </main>
    );
}
