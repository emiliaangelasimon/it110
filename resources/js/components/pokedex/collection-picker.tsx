import { router, useForm, usePage } from '@inertiajs/react';
import { Check, FolderPlus, Plus } from 'lucide-react';
import type { FormEvent } from 'react';
import { useRef, useState } from 'react';
import { toast } from 'sonner';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { login } from '@/routes';
import { store as createCollection } from '@/routes/collections';
import {
    destroy as removeFromCollection,
    store as addToCollection,
} from '@/routes/collections/pokemon';
import type { CollectionMembership } from '@/types';

export default function CollectionPicker({
    pokemonId,
    pokemonName,
    collections,
}: {
    pokemonId: number;
    pokemonName: string;
    collections: CollectionMembership[];
}) {
    const page = usePage();
    const [open, setOpen] = useState(false);

    // Membership shown immediately on click, until the server answers.
    const [optimistic, setOptimistic] = useState<Record<number, boolean>>({});
    // One request per collection at a time: a second click would race the first.
    const inFlight = useRef(new Set<number>());

    const isMember = (collection: CollectionMembership) =>
        optimistic[collection.id] ?? collection.has_pokemon;

    function openPicker() {
        if (!page.props.auth.user) {
            router.visit(login());

            return;
        }

        setOpen(true);
    }

    function toggle(collection: CollectionMembership) {
        if (inFlight.current.has(collection.id)) {
            return;
        }

        inFlight.current.add(collection.id);

        const next = !isMember(collection);
        setOptimistic((current) => ({ ...current, [collection.id]: next }));

        const options = {
            preserveScroll: true,
            preserveState: true,
            only: ['collections'],
            onError: () => toast.error('Could not update that collection.'),
            onFinish: () => {
                inFlight.current.delete(collection.id);
                setOptimistic((current) => {
                    const { [collection.id]: _settled, ...rest } = current;

                    return rest;
                });
            },
        };

        if (next) {
            router.post(
                addToCollection.url(collection.id),
                { pokemon_id: pokemonId },
                options,
            );
        } else {
            router.delete(
                removeFromCollection.url({
                    collection: collection.id,
                    pokemonId,
                }),
                options,
            );
        }
    }

    const form = useForm({ name: '' });

    function create(event: FormEvent) {
        event.preventDefault();

        // Creating from here also drops this Pokémon straight in.
        form.transform((data) => ({
            name: data.name,
            pokemon_id: pokemonId,
        }));

        form.post(createCollection.url(), {
            preserveScroll: true,
            preserveState: true,
            only: ['collections'],
            onSuccess: () => form.reset('name'),
        });
    }

    return (
        <>
            <Button
                type="button"
                variant="outline"
                className="min-h-11 rounded-full"
                data-test="open-collection-picker"
                onClick={openPicker}
            >
                <FolderPlus />
                Add to collection
            </Button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent
                    className="sm:max-w-md"
                    data-test="collection-picker"
                >
                    <DialogHeader>
                        <DialogTitle>
                            Add {pokemonName} to a collection
                        </DialogTitle>
                        <DialogDescription>
                            Tap a collection to add or remove {pokemonName}.
                        </DialogDescription>
                    </DialogHeader>

                    {collections.length > 0 ? (
                        <ul className="-mx-1 max-h-64 space-y-1 overflow-y-auto px-1">
                            {collections.map((collection) => {
                                const member = isMember(collection);

                                return (
                                    <li key={collection.id}>
                                        <button
                                            type="button"
                                            aria-pressed={member}
                                            className={cn(
                                                'flex min-h-11 w-full items-center gap-3 rounded-lg border px-3 text-left text-sm font-medium transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60',
                                                member
                                                    ? 'border-primary/40 bg-primary/5'
                                                    : 'hover:bg-accent',
                                            )}
                                            data-test="collection-toggle"
                                            onClick={() => toggle(collection)}
                                        >
                                            <span
                                                className={cn(
                                                    'flex size-5 shrink-0 items-center justify-center rounded-full border',
                                                    member
                                                        ? 'border-primary bg-primary text-primary-foreground'
                                                        : 'border-input',
                                                )}
                                            >
                                                {member && (
                                                    <Check
                                                        className="size-3.5"
                                                        aria-hidden="true"
                                                    />
                                                )}
                                            </span>
                                            <span className="min-w-0 flex-1 truncate">
                                                {collection.name}
                                            </span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    ) : (
                        <p className="text-sm text-muted-foreground">
                            You don&apos;t have any collections yet. Create your
                            first one below.
                        </p>
                    )}

                    <form className="space-y-2 border-t pt-4" onSubmit={create}>
                        <label
                            htmlFor="new-collection"
                            className="text-sm font-medium"
                        >
                            New collection
                        </label>
                        <div className="flex gap-2">
                            <Input
                                id="new-collection"
                                value={form.data.name}
                                onChange={(event) =>
                                    form.setData('name', event.target.value)
                                }
                                maxLength={60}
                                placeholder="e.g. My Dream Team"
                                autoComplete="off"
                                className="h-11"
                                aria-invalid={!!form.errors.name}
                                data-test="new-collection-name"
                            />
                            <Button
                                type="submit"
                                className="min-h-11"
                                disabled={
                                    form.processing ||
                                    form.data.name.trim() === ''
                                }
                                data-test="new-collection-submit"
                            >
                                <Plus />
                                Create
                            </Button>
                        </div>
                        <InputError message={form.errors.name} />
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
