import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { useEffect } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { store, update } from '@/routes/collections';
import type { CollectionDetail } from '@/types';

const NAME_MAX = 60;
const DESCRIPTION_MAX = 500;

export default function CollectionFormDialog({
    open,
    onOpenChange,
    collection,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** Present when editing; leave out to create a new collection. */
    collection?: CollectionDetail | null;
}) {
    const form = useForm({ name: '', description: '' });
    const { setData, clearErrors } = form;

    // Every time the dialog opens, start from the collection being edited (or blank),
    // never from whatever was typed and abandoned last time.
    const initialName = collection?.name ?? '';
    const initialDescription = collection?.description ?? '';

    useEffect(() => {
        if (!open) {
            return;
        }

        clearErrors();
        setData({ name: initialName, description: initialDescription });
    }, [open, initialName, initialDescription, setData, clearErrors]);

    function submit(event: FormEvent) {
        event.preventDefault();

        const options = {
            preserveScroll: true,
            onSuccess: () => onOpenChange(false),
        };

        if (collection) {
            form.put(update.url(collection.id), options);
        } else {
            form.post(store.url(), options);
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md" data-test="collection-form">
                <DialogHeader>
                    <DialogTitle>
                        {collection ? 'Edit collection' : 'New collection'}
                    </DialogTitle>
                    <DialogDescription>
                        {collection
                            ? 'Rename it or change the description.'
                            : 'Group Pokémon into a team, a theme, or a wish list.'}
                    </DialogDescription>
                </DialogHeader>

                <form className="space-y-4" noValidate onSubmit={submit}>
                    <div className="space-y-2">
                        <label
                            htmlFor="collection-name"
                            className="text-sm font-medium"
                        >
                            Name
                        </label>
                        <Input
                            id="collection-name"
                            value={form.data.name}
                            onChange={(event) =>
                                setData('name', event.target.value)
                            }
                            maxLength={NAME_MAX}
                            placeholder="e.g. My Dream Team"
                            autoComplete="off"
                            className="h-11"
                            aria-invalid={!!form.errors.name}
                            data-test="collection-name"
                        />
                        <InputError message={form.errors.name} />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="collection-description"
                            className="text-sm font-medium"
                        >
                            Description{' '}
                            <span className="font-normal text-muted-foreground">
                                (optional)
                            </span>
                        </label>
                        <textarea
                            id="collection-description"
                            value={form.data.description}
                            onChange={(event) =>
                                setData('description', event.target.value)
                            }
                            rows={3}
                            maxLength={DESCRIPTION_MAX}
                            placeholder="What is this collection for?"
                            aria-invalid={!!form.errors.description}
                            className="w-full resize-y rounded-xl border border-input bg-transparent px-3 py-2.5 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30"
                            data-test="collection-description"
                        />
                        <div className="flex items-start justify-between gap-3">
                            <InputError message={form.errors.description} />
                            <span className="ml-auto text-xs text-muted-foreground tabular-nums">
                                {form.data.description.length} /{' '}
                                {DESCRIPTION_MAX}
                            </span>
                        </div>
                    </div>

                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button
                            type="button"
                            variant="outline"
                            className="min-h-11"
                            disabled={form.processing}
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="min-h-11"
                            disabled={
                                form.processing || form.data.name.trim() === ''
                            }
                            data-test="collection-submit"
                        >
                            {collection ? 'Save changes' : 'Create collection'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
