import { Link } from '@inertiajs/react';
import { EllipsisVertical, Pencil, Trash2 } from 'lucide-react';
import type { CSSProperties } from 'react';
import PokeballLogo from '@/components/pokedex/pokeball-logo';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { show } from '@/routes/collections';
import type { CollectionSummary } from '@/types';

export default function CollectionCard({
    collection,
    index = 0,
    onEdit,
    onDelete,
}: {
    collection: CollectionSummary;
    /** Position in the grid; staggers the entrance animation. */
    index?: number;
    onEdit: () => void;
    onDelete: () => void;
}) {
    return (
        <article
            className="group relative animate-fade-up"
            style={
                { '--delay': `${Math.min(index, 11) * 40}ms` } as CSSProperties
            }
            data-test="collection-card"
        >
            <Link
                href={show(collection.id)}
                className="block card-lift overflow-hidden rounded-2xl border bg-card shadow-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
            >
                {/* 2×2 artwork preview; empty cells keep the grid shape. */}
                <div
                    className="grid aspect-[16/9] grid-cols-2 grid-rows-2 gap-px bg-border"
                    aria-hidden="true"
                >
                    {[0, 1, 2, 3].map((slot) => (
                        <div
                            key={slot}
                            className="relative flex items-center justify-center overflow-hidden bg-muted"
                        >
                            {collection.preview[slot] ? (
                                <img
                                    src={collection.preview[slot]}
                                    alt=""
                                    width={475}
                                    height={475}
                                    loading="lazy"
                                    decoding="async"
                                    className="size-full object-contain p-1"
                                />
                            ) : (
                                <PokeballLogo className="size-1/2 opacity-20" />
                            )}
                        </div>
                    ))}
                </div>
                <div className="space-y-1 p-4">
                    <h3 className="truncate pr-10 text-base font-semibold">
                        {collection.name}
                    </h3>
                    {collection.description && (
                        <p className="line-clamp-2 text-sm text-muted-foreground">
                            {collection.description}
                        </p>
                    )}
                    <p className="text-xs font-medium text-muted-foreground tabular-nums">
                        {collection.pokemon_count} Pokémon
                    </p>
                </div>
            </Link>

            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-1 bottom-2 size-11 rounded-full"
                        aria-label={`Actions for ${collection.name}`}
                        data-test="collection-actions"
                    >
                        <EllipsisVertical aria-hidden="true" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                    <DropdownMenuItem
                        className="min-h-11 sm:min-h-8"
                        data-test="collection-edit"
                        onSelect={onEdit}
                    >
                        <Pencil aria-hidden="true" />
                        Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        variant="destructive"
                        className="min-h-11 sm:min-h-8"
                        data-test="collection-delete"
                        onSelect={onDelete}
                    >
                        <Trash2 aria-hidden="true" />
                        Delete
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </article>
    );
}
