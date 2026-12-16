import { Form, Head, Link } from '@inertiajs/react';
import {
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    Heart,
    Sparkles,
} from 'lucide-react';
import PokemonArtwork from '@/components/pokemon-artwork';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { index as favorites } from '@/routes/favorites';
import { store } from '@/routes/favorites';
import { chapter } from '@/routes/pokemon';

type Pokemon = {
    name: string;
    url: string;
};

type Props = {
    pokemon: Pokemon[];
    pagination: {
        page: number;
        perPage: number;
        total: number;
        lastPage: number;
    };
    favoriteIds: number[];
    fromBackup: boolean;
};

function generationFor(id: number): number {
    if (id <= 151) return 1;
    if (id <= 251) return 2;
    if (id <= 386) return 3;
    if (id <= 493) return 4;
    if (id <= 649) return 5;
    if (id <= 721) return 6;
    if (id <= 809) return 7;
    if (id <= 905) return 8;
    return 9;
}

export default function Index({
    pokemon,
    pagination,
    favoriteIds,
    fromBackup,
}: Props) {
    const pokemonId = (url: string): number =>
        Number(url.split('/').filter(Boolean).at(-1));

    return (
        <>
            <Head title="Pokédex" />
            <div className="mx-auto max-w-7xl p-5 sm:p-8">
                <section className="pokemon-shadow relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-8">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
                    >
                        <PokemonArtwork
                            id={133}
                            name=""
                            width={160}
                            height={160}
                            className="pokemon-float absolute top-1/2 right-6 hidden w-32 -translate-y-1/2 opacity-25 md:block"
                        />
                        <div className="absolute right-6 bottom-4 hidden items-center gap-2 md:flex">
                            {[25, 4, 7].map((id) => (
                                <span
                                    key={id}
                                    className="flex size-12 items-center justify-center rounded-full border-2 border-background bg-secondary/10 p-1"
                                >
                                    <PokemonArtwork
                                        id={id}
                                        name=""
                                        width={40}
                                        height={40}
                                        className="size-10 object-contain"
                                    />
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="relative z-10">
                        <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-primary uppercase">
                            <Sparkles className="size-4" />
                            National Pokédex
                        </p>
                        <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                            Discover every Pokémon
                        </h1>
                        <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
                            Explore the full collection, discover each
                            generation, and save your favorites along the way.
                        </p>
                        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-muted-foreground">
                            <Sparkles className="size-4 text-primary" />
                            {pagination.total.toLocaleString()} Pokémon
                        </p>
                    </div>
                </section>

                {fromBackup && (
                    <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100">
                        <AlertCircle className="mt-0.5 size-4 shrink-0" />
                        PokéAPI is unavailable. Showing the saved catalog so you
                        can keep exploring.
                    </div>
                )}

                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {pokemon.map((item) => {
                        const id = pokemonId(item.url);
                        const saved = favoriteIds.includes(id);

                        return (
                            <article
                                key={item.name}
                                className="pokemon-shadow group overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:border-primary/30"
                            >
                                <div className="h-1.5 bg-gradient-to-r from-primary via-accent to-secondary" />
                                <Link
                                    href={chapter(generationFor(id))}
                                    className="block p-3 sm:p-4"
                                >
                                    <div className="rounded-xl bg-gradient-to-br from-secondary/10 via-background to-accent/20 p-2">
                                        <PokemonArtwork
                                            key={id}
                                            id={id}
                                            name={item.name}
                                            width={240}
                                            height={240}
                                            className="mx-auto h-36 w-full object-contain transition duration-300 group-hover:scale-[1.03] sm:h-40"
                                        />
                                    </div>
                                    <h2 className="mt-3 text-center text-sm font-bold capitalize">
                                        {item.name}
                                    </h2>
                                    <p className="mt-1 text-center text-[11px] font-semibold tracking-[0.16em] text-muted-foreground">
                                        #{String(id).padStart(4, '0')}
                                    </p>
                                </Link>

                                {saved ? (
                                    <Link
                                        href={favorites()}
                                        className="mt-3 flex h-9 items-center justify-center gap-2 rounded-lg bg-secondary text-sm font-semibold"
                                    >
                                        <Heart className="size-4 fill-current" />
                                        Saved
                                    </Link>
                                ) : (
                                    <Form
                                        {...store.form()}
                                        transform={(data) => ({
                                            ...data,
                                            pokemon_id: id,
                                            pokemon_name: item.name,
                                        })}
                                        className="mt-3"
                                    >
                                        {({ processing }) => (
                                            <Button
                                                type="submit"
                                                variant="outline"
                                                className="w-full rounded-lg"
                                                disabled={processing}
                                            >
                                                {processing ? (
                                                    <Spinner />
                                                ) : (
                                                    <Heart className="size-4" />
                                                )}
                                                Save
                                            </Button>
                                        )}
                                    </Form>
                                )}
                            </article>
                        );
                    })}
                </div>

                <nav
                    aria-label="Pokédex pagination"
                    className="mt-8 flex items-center justify-between"
                >
                    <Link
                        href={`/pokemon?page=${Math.max(1, pagination.page - 1)}`}
                        preserveScroll
                        className={
                            pagination.page === 1
                                ? 'pointer-events-none flex items-center gap-2 opacity-40'
                                : 'flex items-center gap-2 font-semibold'
                        }
                    >
                        <ChevronLeft className="size-4" />
                        Previous
                    </Link>
                    <span className="text-sm text-muted-foreground">
                        Page {pagination.page} of {pagination.lastPage}
                    </span>
                    <Link
                        href={`/pokemon?page=${Math.min(pagination.lastPage, pagination.page + 1)}`}
                        preserveScroll
                        className={
                            pagination.page === pagination.lastPage
                                ? 'pointer-events-none flex items-center gap-2 opacity-40'
                                : 'flex items-center gap-2 font-semibold'
                        }
                    >
                        Next
                        <ChevronRight className="size-4" />
                    </Link>
                </nav>
            </div>
        </>
    );
}
