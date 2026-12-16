import { Form, Head, Link } from '@inertiajs/react';
import { ArrowRight, Heart, Trash2 } from 'lucide-react';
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

const emptySlots = [1, 2, 3, 4];

export default function Favorites({ favorites }: { favorites: Favorite[] }) {
    const caughtCount = Math.min(favorites.length, 151);
    const caughtProgress = Math.min((favorites.length / 151) * 100, 100);

    return (
        <>
            <Head title="Your favorites" />
            <div className="favorites-page relative isolate min-h-full overflow-hidden px-5 py-6 text-white sm:px-8 sm:py-8">
                <div className="relative z-10 mx-auto max-w-7xl">
                    <section className="favorites-dex-banner relative overflow-hidden rounded-2xl border-[3px] border-[#222224] bg-[#EE1515] p-5 shadow-[6px_6px_0_#222224] sm:p-8">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-12 -bottom-20 size-64 rounded-full border-[28px] border-white/10"
                        />
                        <div className="relative z-10 flex items-start justify-between gap-5">
                            <div>
                                <h1 className="favorites-display-heading text-4xl font-bold text-white sm:text-5xl">
                                    Your favorites
                                </h1>
                                <p className="favorites-display-heading mt-2 text-xl font-bold text-[#FFDE00] sm:text-2xl">
                                    Gotta keep 'em all.
                                </p>
                            </div>
                            <div
                                aria-hidden="true"
                                className="flex shrink-0 flex-col items-center gap-2"
                            >
                                <div className="relative flex size-16 items-center justify-center rounded-full border-[3px] border-[#222224] bg-[#3B4CCA] shadow-[3px_3px_0_#222224] sm:size-20">
                                    <span className="absolute top-3 left-3 size-5 rounded-full bg-white sm:size-6" />
                                    <span className="size-8 rounded-full border-[3px] border-white/80 bg-[#3B4CCA] sm:size-10" />
                                </div>
                                <div className="flex gap-1.5">
                                    <span className="size-2.5 rounded-full border border-[#222224] bg-[#CC0000]" />
                                    <span className="size-2.5 rounded-full border border-[#222224] bg-[#FFDE00]" />
                                    <span className="size-2.5 rounded-full border border-[#222224] bg-white" />
                                </div>
                            </div>
                        </div>

                        <div className="relative z-10 mt-6 max-w-sm">
                            <div className="flex items-center justify-between text-sm font-bold">
                                <span>{caughtCount} / 151 caught</span>
                                <span>{Math.round(caughtProgress)}%</span>
                            </div>
                            <div
                                role="progressbar"
                                aria-label="Pokédex completion"
                                aria-valuemin={0}
                                aria-valuemax={151}
                                aria-valuenow={caughtCount}
                                className="mt-2 h-3 overflow-hidden rounded-full border-2 border-[#222224] bg-white"
                            >
                                <div
                                    className="h-full rounded-full bg-[#FFDE00] transition-[width] duration-500"
                                    style={{ width: `${caughtProgress}%` }}
                                />
                            </div>
                        </div>
                    </section>

                    {favorites.length === 0 && (
                        <section className="mt-10 flex flex-col items-center rounded-2xl border-2 border-dashed border-white/80 bg-[#3B4CCA] px-6 py-10 text-center shadow-[6px_6px_0_#222224]">
                            <div
                                aria-hidden="true"
                                className="favorites-empty-mark flex size-20 items-center justify-center rounded-full border-[3px] border-[#222224] bg-white text-4xl font-bold text-[#3B4CCA]"
                            >
                                ?
                            </div>
                            <h2 className="favorites-display-heading mt-5 text-2xl font-bold text-white">
                                Your collection starts here
                            </h2>
                            <p className="mt-2 max-w-md text-sm leading-6 text-white">
                                Browse the Pokédex and save a few favorites to
                                fill your first collection cards.
                            </p>
                            <Button
                                asChild
                                className="mt-6 rounded-full border-2 border-white bg-[#EE1515] px-5 text-white shadow-[3px_3px_0_#222224] transition hover:-translate-y-0.5 hover:bg-[#CC0000]"
                            >
                                <Link href={pokemon()}>
                                    Explore the Pokédex
                                    <ArrowRight className="size-4" />
                                </Link>
                            </Button>
                        </section>
                    )}

                    <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                        {favorites.map((favorite) => (
                            <article
                                key={favorite.id}
                                className="favorites-trading-card group relative overflow-hidden rounded-2xl border-[3px] border-[#222224] bg-white text-[#222224]"
                            >
                                <div className="favorites-art-area relative flex h-56 items-center justify-center overflow-hidden border-b-[3px] border-[#222224]">
                                    <span className="absolute top-3 left-3 rounded-lg border-2 border-[#222224] bg-white px-2.5 py-1 text-xs font-bold text-[#222224] shadow-[2px_2px_0_#222224]">
                                        No.{' '}
                                        {String(favorite.pokemon_id).padStart(
                                            3,
                                            '0',
                                        )}
                                    </span>
                                    <span className="absolute top-3 right-3 rounded-lg border-2 border-white bg-[#3B4CCA] px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                                        Trainer pick
                                    </span>
                                    <div
                                        aria-hidden="true"
                                        className="favorites-card-emblem flex size-48 items-center justify-center rounded-full border-[3px] border-[#222224] bg-white text-7xl font-bold text-[#3B4CCA]"
                                    >
                                        {favorite.pokemon_name
                                            .charAt(0)
                                            .toUpperCase()}
                                    </div>
                                    {!favorite.available && (
                                        <span className="absolute right-3 bottom-3 rounded-lg border-2 border-[#222224] bg-white px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#222224] uppercase">
                                            Saved offline
                                        </span>
                                    )}
                                </div>

                                <div className="p-4 sm:p-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <p className="text-[10px] font-bold tracking-[0.16em] text-[#CC0000] uppercase">
                                                Pokédex entry
                                            </p>
                                            <h2 className="favorites-display-heading mt-1 text-2xl font-bold capitalize">
                                                {favorite.pokemon_name}
                                            </h2>
                                        </div>
                                        <span className="favorites-heart-control flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-[#222224] bg-[#EE1515] text-white shadow-[2px_2px_0_#222224]">
                                            <Heart className="size-5 fill-current" />
                                        </span>
                                    </div>

                                    <Form
                                        {...update.form(favorite.id)}
                                        className="mt-5 space-y-3"
                                    >
                                        {({ processing, errors }) => (
                                            <>
                                                <label
                                                    htmlFor={`note-${favorite.id}`}
                                                    className="text-xs font-bold tracking-wide text-[#222224] uppercase"
                                                >
                                                    Trainer note
                                                </label>
                                                <textarea
                                                    id={`note-${favorite.id}`}
                                                    name="note"
                                                    defaultValue={
                                                        favorite.note ?? ''
                                                    }
                                                    rows={2}
                                                    maxLength={500}
                                                    placeholder="Write a note for this card..."
                                                    className="w-full resize-y rounded-xl border-2 border-[#222224] bg-white px-3 py-2 text-sm text-[#222224] outline-none placeholder:text-[#222224]/60 focus-visible:ring-2 focus-visible:ring-[#3B4CCA]"
                                                />
                                                <InputError
                                                    message={errors.note}
                                                    className="text-[#CC0000] dark:text-[#CC0000]"
                                                />
                                                <Button
                                                    type="submit"
                                                    className="w-full rounded-xl border-2 border-[#222224] bg-[#3B4CCA] font-bold text-white shadow-[3px_3px_0_#222224] transition hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-[#CC0000]"
                                                    disabled={processing}
                                                >
                                                    {processing && <Spinner />}
                                                    Save note
                                                </Button>
                                            </>
                                        )}
                                    </Form>
                                    <Form
                                        {...destroy.form(favorite.id)}
                                        className="mt-3"
                                    >
                                        {({ processing }) => (
                                            <Button
                                                type="submit"
                                                variant="ghost"
                                                className="w-full rounded-xl font-semibold text-[#CC0000] hover:bg-[#CC0000] hover:text-white"
                                                disabled={processing}
                                            >
                                                {processing ? (
                                                    <Spinner />
                                                ) : (
                                                    <Trash2 className="size-4" />
                                                )}
                                                Remove card
                                            </Button>
                                        )}
                                    </Form>
                                </div>
                            </article>
                        ))}

                        {emptySlots.map((slot) => (
                            <article
                                key={`empty-slot-${slot}`}
                                aria-label={`Empty Pokédex slot ${slot}`}
                                className="flex min-h-[25rem] flex-col items-center justify-center rounded-2xl border-[3px] border-dashed border-white/80 bg-[#3B4CCA]/70 p-6 text-center text-white"
                            >
                                <div
                                    aria-hidden="true"
                                    className="favorites-empty-silhouette relative flex size-36 items-center justify-center rounded-full border-2 border-dashed border-white/80"
                                >
                                    <span className="absolute top-6 size-16 rounded-full bg-[#222224]/70" />
                                    <span className="absolute bottom-5 size-24 rounded-[48%] bg-[#222224]/70" />
                                    <span className="relative z-10 text-5xl font-bold text-white">
                                        ?
                                    </span>
                                </div>
                                <p className="favorites-display-heading mt-5 text-xl font-bold">
                                    Open slot
                                </p>
                                <p className="mt-1 text-sm text-white/80">
                                    Your next favorite goes here
                                </p>
                            </article>
                        ))}
                    </div>

                    <div className="mt-10 text-center">
                        <Link
                            href={pokemon()}
                            className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-[#EE1515] px-5 py-3 text-sm font-bold text-white shadow-[4px_4px_0_#222224] transition hover:-translate-y-0.5 hover:bg-[#CC0000]"
                        >
                            Continue exploring
                            <ArrowRight className="size-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
