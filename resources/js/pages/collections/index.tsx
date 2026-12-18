import { Head, router } from '@inertiajs/react';
import { FolderHeart, Plus } from 'lucide-react';
import { useState } from 'react';
import CollectionCard from '@/components/pokedex/collection-card';
import CollectionFormDialog from '@/components/pokedex/collection-form-dialog';
import ConfirmDeleteDialog from '@/components/pokedex/confirm-delete-dialog';
import EmptyState from '@/components/pokedex/empty-state';
import SectionHeading from '@/components/pokedex/section-heading';
import { Button } from '@/components/ui/button';
import { destroy } from '@/routes/collections';
import type { CollectionSummary } from '@/types';

export default function CollectionsIndex({
    collections,
}: {
    collections: CollectionSummary[];
}) {
    // One dialog instance serves create (no target) and edit (a target).
    const [formOpen, setFormOpen] = useState(false);
    const [editing, setEditing] = useState<CollectionSummary | null>(null);

    function openCreate() {
        setEditing(null);
        setFormOpen(true);
    }

    function openEdit(collection: CollectionSummary) {
        setEditing(collection);
        setFormOpen(true);
    }

    const [deleting, setDeleting] = useState<CollectionSummary | null>(null);
    const [deleteProcessing, setDeleteProcessing] = useState(false);

    function confirmDelete() {
        const target = deleting;

        if (!target) {
            return;
        }

        router.delete(destroy.url(target.id), {
            preserveScroll: true,
            onStart: () => setDeleteProcessing(true),
            onFinish: () => {
                setDeleteProcessing(false);
                setDeleting(null);
            },
        });
    }

    return (
        <>
            <Head title="My collections" />

            <div className="bg-brand-glow">
                <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <SectionHeading
                            as="h1"
                            eyebrow="Your teams"
                            title="My collections"
                            description="Group Pokémon into teams, themes or wish lists. Add them from any Pokémon's page."
                            className="animate-fade-up"
                        />
                        <Button
                            className="min-h-11 shrink-0 self-start sm:self-auto"
                            data-test="new-collection"
                            onClick={openCreate}
                        >
                            <Plus aria-hidden="true" />
                            New collection
                        </Button>
                    </div>

                    {collections.length > 0 ? (
                        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {collections.map((collection, index) => (
                                <CollectionCard
                                    key={collection.id}
                                    collection={collection}
                                    index={index}
                                    onEdit={() => openEdit(collection)}
                                    onDelete={() => setDeleting(collection)}
                                />
                            ))}
                        </div>
                    ) : (
                        <EmptyState
                            icon={FolderHeart}
                            title="No collections yet"
                            description="Create your first collection, then add Pokémon to it from their detail pages."
                            className="mt-8"
                        >
                            <Button
                                className="min-h-11"
                                data-test="empty-create"
                                onClick={openCreate}
                            >
                                <Plus aria-hidden="true" />
                                Create a collection
                            </Button>
                        </EmptyState>
                    )}
                </div>
            </div>

            <CollectionFormDialog
                open={formOpen}
                onOpenChange={setFormOpen}
                collection={editing}
            />

            <ConfirmDeleteDialog
                open={deleting !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setDeleting(null);
                    }
                }}
                title={`Delete “${deleting?.name ?? ''}”?`}
                description="The collection will be removed. The Pokémon in it stay in the Pokédex and your favorites."
                confirmLabel="Delete collection"
                processing={deleteProcessing}
                onConfirm={confirmDelete}
            />
        </>
    );
}
