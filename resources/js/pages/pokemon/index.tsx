import { Form, Head, Link } from '@inertiajs/react';
import { AlertCircle, Heart, Sparkles } from 'lucide-react';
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
            <div className="mx-auto max-w-6xl p-5 sm:p-8">
                <div className="rounded-[2rem] bg-[#e6efe2] p-6 sm:p-10 dark:bg-[#111d15]">
                    <div className="flex items-center gap-2 text-sm font-medium text-[#1f5138] dark:text-[#8ed2a9]">
                        <Sparkles className="h-4 w-4" />
                        The Pokédex
                    </div>
                    <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
                        Explore a growing world
                    </h1>
                    <p className="mt-4 max-w-2xl text-muted-foreground">
                        Browse the Pokémon catalog, open a generation chapter,
                        and save creatures to your personal collection.
                    </p>
                </div>

                {fromBackup && (
                    <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        PokéAPI is unavailable. Showing the locally saved
                        catalog so you can continue exploring.
                    </div>
                )}

                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {pokemon.map((item) => {
                        const id = pokemonId(item.url);
                        const saved = favoriteIds.includes(id);

                        return (
                            <article
                                key={item.name}
                                className="rounded-3xl border bg-card p-4 shadow-sm"
                            >
                                <Link
                                    href={chapter(
                                        id <= 151
                                            ? 1
                                            : id <= 251
                                              ? 2
                                              : id <= 386
                                                ? 3
                                                : id <= 493
                                                  ? 4
                                                  : id <= 649
                                                    ? 5
                                                    : id <= 721
                                                      ? 6
                                                      : id <= 809
                                                        ? 7
                                                        : id <= 905
                                                          ? 8
                                                          : 9,
                                    )}
                                    className="block"
                                >
                                    <img
                                        src={`/sprites/${id}.png`}
                                        alt={item.name}
                                        width={96}
                                        height={96}
                                        loading="lazy"
                                        className="mx-auto h-24 w-24 object-contain"
                                    />
                                    <h2 className="mt-3 text-center font-medium capitalize">
                                        {item.name}
                                    </h2>
                                </Link>

                                {saved ? (
                                    <Link
                                        href={favorites()}
                                        className="mt-4 flex h-9 items-center justify-center gap-2 rounded-md bg-secondary text-sm font-medium"
                                    >
                                        <Heart className="h-4 w-4 fill-current" />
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
                                        className="mt-4"
                                    >
                                        {({ processing }) => (
                                            <Button
                                                type="submit"
                                                variant="outline"
                                                className="w-full"
                                                disabled={processing}
                                            >
                                                {processing ? (
                                                    <Spinner />
                                                ) : (
                                                    <Heart className="h-4 w-4" />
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
                                ? 'pointer-events-none opacity-40'
                                : ''
                        }
                    >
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
                                ? 'pointer-events-none opacity-40'
                                : ''
                        }
                    >
                        Next
                    </Link>
                </nav>
            </div>
        </>
    );
}
