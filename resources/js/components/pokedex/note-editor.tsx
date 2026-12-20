import { Link, router, useForm, usePage } from '@inertiajs/react';
import { LogIn, Save, Trash2 } from 'lucide-react';
import type { FormEvent } from 'react';
import { useEffect, useState } from 'react';
import ConfirmDeleteDialog from '@/components/pokedex/confirm-delete-dialog';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/format';
import { cn } from '@/lib/utils';
import { login } from '@/routes';
import { destroy, upsert } from '@/routes/notes';
import type { PokemonNote } from '@/types';

const MAX = 2000;

export default function NoteEditor({
    pokemonId,
    pokemonName,
    note,
}: {
    pokemonId: number;
    pokemonName: string;
    note: PokemonNote | null;
}) {
    const page = usePage();
    const signedIn = !!page.props.auth.user;

    const saved = note?.body ?? '';
    const form = useForm({ body: saved });
    const body = form.data.body;
    const dirty = body !== saved;
    const remaining = MAX - body.length;
    const tooLong = remaining < 0;
    const blank = body.trim() === '';
    const savedAt = formatDate(note?.updated_at ?? null);

    // After a save or delete the server's copy is the truth; make it the new baseline.
    const { setData, setDefaults } = form;

    useEffect(() => {
        setDefaults('body', saved);
        setData('body', saved);
    }, [saved, setData, setDefaults]);

    function save(event: FormEvent) {
        event.preventDefault();

        if (!dirty || blank || tooLong || form.processing) {
            return;
        }

        form.put(upsert.url(pokemonId), {
            preserveScroll: true,
            preserveState: true,
            only: ['note'],
        });
    }

    const [confirming, setConfirming] = useState(false);
    const [deleting, setDeleting] = useState(false);

    function remove() {
        router.delete(destroy.url(pokemonId), {
            preserveScroll: true,
            preserveState: true,
            only: ['note'],
            onStart: () => setDeleting(true),
            onSuccess: () => setConfirming(false),
            onFinish: () => setDeleting(false),
        });
    }

    if (!signedIn) {
        return (
            <div className="space-y-3 text-sm" data-test="note-guest">
                <p className="text-muted-foreground">
                    Keep your own thoughts on {pokemonName}: favorite moves,
                    where you caught it, team ideas. Notes are private to your
                    account.
                </p>
                <Button asChild className="min-h-11">
                    <Link href={login()}>
                        <LogIn /> Log in to write notes
                    </Link>
                </Button>
            </div>
        );
    }

    return (
        <form className="space-y-3" onSubmit={save}>
            <label htmlFor={`note-${pokemonId}`} className="sr-only">
                Your note on {pokemonName}
            </label>
            <textarea
                id={`note-${pokemonId}`}
                value={body}
                onChange={(event) => setData('body', event.target.value)}
                rows={5}
                placeholder={`Write something about ${pokemonName}…`}
                aria-invalid={tooLong || !!form.errors.body}
                aria-describedby="note-help"
                className="w-full resize-y rounded-xl border border-input bg-transparent px-3 py-2.5 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30"
                data-test="note-body"
            />
            <div
                id="note-help"
                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-muted-foreground"
            >
                {form.errors.body ? (
                    <span className="text-destructive" role="alert">
                        {form.errors.body}
                    </span>
                ) : savedAt && !dirty ? (
                    <span>Saved {savedAt}</span>
                ) : dirty ? (
                    <span>Unsaved changes</span>
                ) : (
                    <span>Private to you</span>
                )}
                <span
                    className={cn(tooLong && 'font-semibold text-destructive')}
                    aria-live="polite"
                    data-test="note-counter"
                >
                    {body.length.toLocaleString()} / {MAX.toLocaleString()}
                </span>
            </div>
            <div className="flex flex-wrap gap-2">
                <Button
                    type="submit"
                    className="min-h-11"
                    disabled={!dirty || blank || tooLong || form.processing}
                    data-test="note-save"
                >
                    <Save />
                    {note ? 'Save changes' : 'Save note'}
                </Button>
                {note && (
                    <Button
                        type="button"
                        variant="ghost"
                        className="min-h-11 text-destructive hover:bg-destructive/10 hover:text-destructive"
                        data-test="note-delete"
                        onClick={() => setConfirming(true)}
                    >
                        <Trash2 />
                        Delete note
                    </Button>
                )}
            </div>

            <ConfirmDeleteDialog
                open={confirming}
                onOpenChange={setConfirming}
                title="Delete this note?"
                description={`Your note on ${pokemonName} will be permanently removed.`}
                confirmLabel="Delete note"
                processing={deleting}
                onConfirm={remove}
            />
        </form>
    );
}
