import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, Map } from 'lucide-react';
import PokemonArtwork from '@/components/pokemon-artwork';

type Pokemon = { id: number; name: string; image: string };

const stories: Record<number, { title: string; intro: string }> = {
    1: {
        title: 'Kanto awakens',
        intro: 'The original 151 begin a world of discovery, friendship, and evolution.',
    },
    2: {
        title: 'Johto deepens',
        intro: 'New species and traditions reveal a world larger than one region.',
    },
    3: {
        title: 'Hoenn expands',
        intro: 'Oceans, weather, and powerful transformations reshape the journey.',
    },
    4: {
        title: 'Sinnoh rises',
        intro: 'Ancient myths and legendary Pokémon bring the past to life.',
    },
    5: {
        title: 'Unova arrives',
        intro: 'A new region offers fresh perspectives on familiar ideas.',
    },
    6: {
        title: 'Kalos shines',
        intro: 'Style and Mega Evolution bring dramatic changes to old partners.',
    },
    7: {
        title: 'Alola transforms',
        intro: 'Island traditions show how a region can shape its Pokémon.',
    },
    8: {
        title: 'Galar evolves',
        intro: 'A modern region blends bold stadium battles with legendary power.',
    },
    9: {
        title: 'Paldea opens',
        intro: 'An open-world adventure invites you to choose your own path.',
    },
};

export default function Chapter({
    generation,
    pokemon,
}: {
    generation: number;
    pokemon: Pokemon[];
}) {
    const story = stories[generation] ?? stories[1];

    return (
        <>
            <Head title={`Generation ${generation}: ${story.title}`} />
            <div className="mx-auto max-w-7xl p-5 sm:p-8">
                <section className="pokemon-shadow relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-8">
                    {pokemon[0] && (
                        <PokemonArtwork
                            id={pokemon[0].id}
                            name=""
                            width={180}
                            height={180}
                            className="pokemon-float absolute top-1/2 right-5 hidden w-36 -translate-y-1/2 opacity-35 md:block"
                        />
                    )}
                    <div className="relative z-10">
                        <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-primary uppercase">
                            <Map className="size-4" />
                            Generation {generation}
                        </p>
                        <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                            {story.title}
                        </h1>
                        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
                            {story.intro}
                        </p>
                    </div>
                </section>

                <section className="py-12">
                    <p className="text-xs font-bold tracking-[0.2em] text-primary uppercase">
                        Chapter {generation}
                    </p>
                    <h2 className="mt-3 text-3xl font-black tracking-tight">
                        Meet the generation
                    </h2>
                    <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
                        Every Pokémon carries a piece of its region. Explore the
                        collection and see how the world has grown.
                    </p>

                    <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                        {pokemon.map((item) => (
                            <article
                                key={item.id}
                                className="pokemon-shadow rounded-2xl border border-border bg-card p-3 text-center transition hover:-translate-y-1 sm:p-4"
                            >
                                <PokemonArtwork
                                    key={item.id}
                                    id={item.id}
                                    name={item.name}
                                    width={240}
                                    height={240}
                                    className="mx-auto h-32 w-full rounded-xl bg-background object-contain sm:h-36 dark:bg-muted/50"
                                />
                                <p className="mt-3 font-bold capitalize">
                                    {item.name}
                                </p>
                                <p className="mt-1 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground">
                                    #{String(item.id).padStart(4, '0')}
                                </p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-secondary p-6 text-white sm:flex-row sm:items-center sm:p-8">
                    <div>
                        <p className="text-xs font-bold tracking-[0.2em] text-accent uppercase">
                            Continue the story
                        </p>
                        <h2 className="mt-2 text-2xl font-semibold">
                            {generation < 9
                                ? `Travel to generation ${generation + 1}`
                                : 'Return to the beginning'}
                        </h2>
                    </div>
                    <Link
                        href={`/chapters/${generation < 9 ? generation + 1 : 1}`}
                        className="pokemon-button inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground transition hover:bg-accent hover:text-accent-foreground"
                    >
                        {generation < 9 ? (
                            <>
                                Next chapter
                                <ArrowRight className="size-4" />
                            </>
                        ) : (
                            <>
                                <ArrowLeft className="size-4" />
                                Return to Kanto
                            </>
                        )}
                    </Link>
                </section>
            </div>
        </>
    );
}
