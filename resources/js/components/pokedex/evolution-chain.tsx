import { Link } from '@inertiajs/react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { dexNumber } from '@/lib/pokemon-types';
import { cn } from '@/lib/utils';
import { show } from '@/routes/pokedex';
import type { EvolutionNode } from '@/types';

/**
 * One evolution stage and, to its right (below on phones), everything it
 * evolves into. Branching chains (Eevee) stack their branches in a column.
 */
export default function EvolutionChain({
    node,
    currentId,
    className,
}: {
    node: EvolutionNode;
    /** The Pokémon whose page this is; highlighted and not linked. */
    currentId: number;
    className?: string;
}) {
    // Many final forms (Eevee has eight) read better as a grid than as one tall column.
    const compact =
        node.children.length > 3 &&
        node.children.every((child) => child.children.length === 0);

    const isCurrent = node.id === currentId;
    const tileClass = cn(
        'flex w-28 flex-col items-center gap-1 rounded-2xl border bg-card p-2 text-center transition-colors outline-none',
        isCurrent
            ? 'border-primary bg-primary/5 ring-2 ring-primary/30'
            : 'hover:border-primary/50 hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/60',
    );
    const tile = (
        <>
            <img
                src={node.artwork}
                alt=""
                width={475}
                height={475}
                loading="lazy"
                decoding="async"
                className="size-20 object-contain"
            />
            <span className="text-xs text-muted-foreground tabular-nums">
                {dexNumber(node.id)}
            </span>
            <span className="text-sm leading-tight font-semibold">
                {node.name}
            </span>
        </>
    );

    return (
        <div
            className={cn(
                'flex flex-col items-center gap-2 md:flex-row md:gap-3',
                className,
            )}
        >
            {isCurrent ? (
                <div
                    aria-current="page"
                    className={tileClass}
                    data-test="evolution-node"
                >
                    {tile}
                </div>
            ) : (
                <Link
                    href={show(node.id)}
                    className={tileClass}
                    data-test="evolution-node"
                >
                    {tile}
                </Link>
            )}

            {node.children.length > 0 && (
                <>
                    <ChevronDown
                        className="size-5 shrink-0 text-muted-foreground md:hidden"
                        aria-hidden="true"
                    />
                    <ChevronRight
                        className="hidden size-5 shrink-0 text-muted-foreground md:block"
                        aria-hidden="true"
                    />
                    <div
                        className={
                            compact
                                ? 'grid grid-cols-2 gap-3 sm:grid-cols-4'
                                : 'flex flex-col gap-3'
                        }
                    >
                        {node.children.map((child) => (
                            <EvolutionChain
                                key={child.id}
                                node={child}
                                currentId={currentId}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
