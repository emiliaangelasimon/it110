import type { LucideIcon } from 'lucide-react';
import { SearchX } from 'lucide-react';
import type { ReactNode } from 'react';
import PokeballLogo from '@/components/pokedex/pokeball-logo';
import { cn } from '@/lib/utils';

export default function EmptyState({
    title,
    description,
    icon: Icon = SearchX,
    className,
    children,
}: {
    title: string;
    description?: string;
    icon?: LucideIcon;
    className?: string;
    children?: ReactNode;
}) {
    return (
        <div
            className={cn(
                'relative flex flex-col items-center gap-4 overflow-hidden rounded-2xl border border-dashed bg-muted/40 px-6 py-14 text-center',
                className,
            )}
            role="status"
        >
            <PokeballLogo
                className="pointer-events-none absolute -right-8 -bottom-8 size-40 opacity-[0.06]"
                aria-hidden="true"
            />
            <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="size-7" aria-hidden="true" />
            </div>
            <div className="space-y-1">
                <h3 className="text-lg font-semibold">{title}</h3>
                {description && (
                    <p className="mx-auto max-w-md text-sm text-pretty text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
            {children && (
                <div className="flex flex-wrap justify-center gap-2">
                    {children}
                </div>
            )}
        </div>
    );
}
