import { Form, Head, Link, router } from '@inertiajs/react';
import { AlertCircle, Heart, Trash2 } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { destroy, update } from '@/routes/favorites';
import { index as pokemon } from '@/routes/pokemon';

type Favorite = {
    id: number;
    pokemon_id: number;
    pokemon_name: string;
    note: string | null;
    available: boolean;
};

export default function Favorites({ favorites }: { favorites: Favorite[] }) {
    return (
        <>
            <Head title="My Favorites" />
            <div className="mx-auto max-w-6xl p-5 sm:p-8">
                <div className="flex flex-col gap-5 rounded-[2rem] bg-[#e6efe2] p-6 sm:flex-row sm:items-end sm:justify-between sm:p-10 dark:bg-[#111d15]">
                    <div>
                        <p className="text-sm font-medium text-[#1f5138] dark:text-[#8ed2a9]">
                            Personal collection
                        </p>
                        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
                            My favorites
                        </h1>
                        <p className="mt-4 max-w-2xl text-muted-foreground">
                            Add notes, review your collection, or remove Pokémon
                            that no longer belong in your story.
                        </p>
                    </div>
                    <Link
                        href={pokemon()}
                        className="rounded-full bg-[#1f5138] px-5 py-3 text-sm font-medium text-white"
                    >
                        Add a Pokémon
                    </Link>
                </div>

                {favorites.length === 0 ? (
                    <div className="mt-8 rounded-3xl border border-dashed p-10 text-center">
                        <Heart className="mx-auto h-8 w-8 text-muted-foreground" />
                        <h2 className="mt-4 text-xl font-semibold">
                            Your collection is empty
                        </h2>
                        <p className="mt-2 text-muted-foreground">
                            Explore the Pokédex and save your first Pokémon.
                        </p>
                    </div>
                ) : (
                    <div className="mt-8 grid gap-5 md:grid-cols-2">
                        {favorites.map((favorite) => (
                            <article
                                key={favorite.id}
                                className="rounded-3xl border bg-card p-5 shadow-sm"
                            >
                                <div className="flex items-center gap-4">
                                    <img
                                        src={`/sprites/${favorite.pokemon_id}.png`}
                                        alt={favorite.pokemon_name}
                                        width={80}
                                        height={80}
                                        loading="lazy"
                                        className="h-20 w-20 object-contain"
                                    />
                                    <div>
                                        <h2 className="text-xl font-semibold capitalize">
                                            {favorite.pokemon_name}
                                        </h2>
                                        <p className="text-sm text-muted-foreground">
                                            Pokémon #{favorite.pokemon_id}
                                        </p>
                                    </div>
                                </div>

                                {!favorite.available && (
                                    <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-100">
                                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                                        PokéAPI could not confirm this Pokémon.
                                        Your saved note remains available.
                                    </div>
                                )}

                                <Form
                                    {...update.form(favorite)}
                                    resetOnSuccess
                                    className="mt-5"
                                >
                                    {({ processing, errors }) => (
                                        <>
                                            <label
                                                htmlFor={`note-${favorite.id}`}
                                                className="text-sm font-medium"
                                            >
                                                Personal note
                                            </label>
                                            <textarea
                                                id={`note-${favorite.id}`}
                                                name="note"
                                                defaultValue={
                                                    favorite.note ?? ''
                                                }
                                                maxLength={500}
                                                rows={3}
                                                className="mt-2 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                            />
                                            <InputError message={errors.note} />
                                            <div className="mt-4 flex justify-between gap-3">
                                                <Button
                                                    type="submit"
                                                    disabled={processing}
                                                >
                                                    {processing && <Spinner />}
                                                    Save note
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="destructive"
                                                    onClick={() =>
                                                        router.delete(
                                                            destroy(favorite)
                                                                .url,
                                                        )
                                                    }
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                    Remove
                                                </Button>
                                            </div>
                                        </>
                                    )}
                                </Form>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
