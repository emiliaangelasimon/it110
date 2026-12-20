import { Head, Link, router } from '@inertiajs/react';
import { ChevronLeft, FolderMinus, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import CollectionFormDialog from '@/components/pokedex/collection-form-dialog';
import ConfirmDeleteDialog from '@/components/pokedex/confirm-delete-dialog';
import EmptyState from '@/components/pokedex/empty-state';
import PokemonCardView from '@/components/pokedex/pokemon-card';
import PokemonGrid from '@/components/pokedex/pokemon-grid';
import { Button } from '@/components/ui/button';
import { destroy, index } from '@/routes/collections';
import { destroy as removeFromCollection } from '@/routes/collections/pokemon';
import { index as pokedex } from '@/routes/pokedex';
import type { CollectionDetail, PokemonCard } from '@/types';

export default function CollectionsShow({
    collection,
    pokemon,
}: {
    collection: CollectionDetail;
    pokemon: PokemonCard[];
}) {
    const [editOpen, setEditOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [deleteProcessing, setDeleteProcessing] = useState(false);

    function confirmDelete() {
        router.delete(destroy.url(collection.id), {
            onStart: () => setDeleteProcessing(true),
            onFinish: () => {
                setDeleteProcessing(false);
                setDeleteOpen(false);
            },
        });
    }

    // Pokémon being removed right now; stops a double-click sending two requests.
    const [removing, setRemoving] = useState<Set<number>>(new Set());

    function remove(item: PokemonCard) {
        if (removing.has(item.id)) {
            return;
        }

        setRemoving((current) => new Set(current).add(item.id));

        router.delete(
            removeFromCollection.url({
                collection: collection.id,
                pokemonId: item.id,
            }),
            {
                preserveScroll: true,
                only: ['pokemon'],
                onFinish: () =>
                    setRemoving((current) => {
                        const next = new Set(current);
                        next.delete(item.id);

                        return next;
                    }),
            },
        );
    }

    return (
        <>
            <Head title={collection.name} />

            <div className="bg-brand-glow">
                <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
                    <Link
                        href={index()}
                        className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-lg px-2 text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60"
                        data-test="back-to-collections"
                    >
                        <ChevronLeft className="size-4" aria-hidden="true" />
                        All collections
                    </Link>

                    <header className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0 space-y-2">
                            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                                Collection
                            </p>
                            <h1
                                className="text-2xl font-bold tracking-tight text-balance [overflow-wrap:anywhere] sm:text-3xl"
                                data-test="collection-title"
                            >
                                {collection.name}
                            </h1>
                            {collection.description && (
                                <p className="max-w-2xl text-base [overflow-wrap:anywhere] whitespace-pre-line text-muted-foreground">
                                    {collection.description}
                                </p>
                            )}
                            <p
                                className="text-sm font-medium text-muted-foreground tabular-nums"
                                data-test="collection-count"
                            >
                                {pokemon.length} Pokémon
                            </p>
                        </div>

                        <div className="flex shrink-0 gap-2">
                            <Button
                                variant="outline"
                                className="min-h-11"
                                data-test="edit-collection"
                                onClick={() => setEditOpen(true)}
                            >
                                <Pencil aria-hidden="true" />
                                Edit
                            </Button>
                            <Button
                                variant="outline"
                                className="min-h-11 text-destructive hover:text-destructive"
                                data-test="delete-collection"
                                onClick={() => setDeleteOpen(true)}
                            >
                                <Trash2 aria-hidden="true" />
                                Delete
                            </Button>
                        </div>
                    </header>

                    {pokemon.length > 0 ? (
                        <PokemonGrid
                            pokemon={pokemon}
                            className="mt-8"
                            renderCard={(item, position) => (
                                <PokemonCardView
                                    pokemon={item}
                                    index={position}
                                    actions={
                                        <button
                                            type="button"
                                            className="group/remove inline-flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
                                            aria-label={`Remove ${item.name} from ${collection.name}`}
                                            title={`Remove from ${collection.name}`}
                                            disabled={removing.has(item.id)}
                                            data-test="remove-from-collection"
                                            onClick={() => remove(item)}
                                        >
                                            <span className="flex size-9 items-center justify-center rounded-full bg-white/85 text-neutral-700 shadow-sm backdrop-blur-sm transition-colors group-hover/remove:bg-white group-hover/remove:text-destructive dark:bg-black/45 dark:text-neutral-100 dark:group-hover/remove:bg-black/65">
                                                <FolderMinus
                                                    className="size-5"
                                                    aria-hidden="true"
                                                />
                                            </span>
                                        </button>
                                    }
                                />
                            )}
                        />
                    ) : (
                        <EmptyState
                            icon={FolderMinus}
                            title="This collection is empty"
                            description="Open any Pokémon and choose “Add to collection” to put it here."
                            className="mt-8"
                        >
                            <Button asChild className="min-h-11">
                                <Link
                                    href={pokedex()}
                                    data-test="browse-pokedex"
                                >
                                    Browse the Pokédex
                                </Link>
                            </Button>
                        </EmptyState>
                    )}
                </div>
            </div>

            <CollectionFormDialog
                open={editOpen}
                onOpenChange={setEditOpen}
                collection={collection}
            />

            <ConfirmDeleteDialog
                open={deleteOpen}
                onOpenChange={setDeleteOpen}
                title={`Delete “${collection.name}”?`}
                description="The collection will be removed. The Pokémon in it stay in the Pokédex and your favorites."
                confirmLabel="Delete collection"
                processing={deleteProcessing}
                onConfirm={confirmDelete}
            />
        </>
    );
}
