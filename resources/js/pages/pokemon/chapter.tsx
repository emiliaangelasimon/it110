import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, Map } from 'lucide-react';

type Pokemon = { id: number; name: string; image: string };

const stories: Record<number, { title: string; intro: string }> = {
    1: {
        title: 'Kanto awakens',
        intro: 'The original 151 establish the rules of friendship, discovery, and evolution.',
    },
    2: {
        title: 'Johto deepens',
        intro: 'New species and traditions show that the world is larger than one region.',
    },
    3: {
        title: 'Hoenn expands',
        intro: 'Weather, oceans, and powerful transformations reshape the journey.',
    },
    4: {
        title: 'Sinnoh rises',
        intro: 'Myth, time, and space turn Pokémon into a story of ancient worlds.',
    },
    5: {
        title: 'Unova arrives',
        intro: 'A new region asks players to see familiar ideas through unfamiliar eyes.',
    },
    6: {
        title: 'Kalos shines',
        intro: 'Beauty and Mega Evolution bring dramatic change to established partners.',
    },
    7: {
        title: 'Alola transforms',
        intro: 'Island traditions and regional forms show how environments shape life.',
    },
    8: {
        title: 'Galar evolves',
        intro: 'A modern region blends industrial progress with legendary power.',
    },
    9: {
        title: 'Paldea opens',
        intro: 'An open-world adventure asks players to choose their own path.',
    },
};

export default function Chapter({
    generation,
    pokemon,
}: {
    generation: number;
    pokemon: Pokemon[];
}) {
    const story = stories[generation];

    return (
        <>
            <Head title={`Generation ${generation}: ${story.title}`} />
            <div className="mx-auto max-w-6xl p-5 sm:p-8">
                <section className="rounded-[2rem] bg-[#e6efe2] p-6 sm:p-10 dark:bg-[#111d15]">
                    <div className="flex items-center gap-2 text-sm font-medium text-[#1f5138] dark:text-[#8ed2a9]">
                        <Map className="h-4 w-4" />
                        Generation {generation}
                    </div>
                    <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
                        {story.title}
                    </h1>
                    <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
                        {story.intro}
                    </p>
                </section>

                <section className="py-12">
                    <p className="text-sm font-semibold tracking-[0.2em] text-[#1f5138] uppercase dark:text-[#8ed2a9]">
                        Chapter {generation}
                    </p>
                    <h2 className="mt-3 text-3xl font-semibold">
                        Meet the generation
                    </h2>
                    <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
                        Each creature carries the visual language of its region.
                        Follow the grid to see how the world changed from one
                        generation to the next.
                    </p>

                    <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                        {pokemon.map((item) => (
                            <article
                                key={item.id}
                                className="rounded-3xl border bg-card p-4 text-center shadow-sm"
                            >
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    width={96}
                                    height={96}
                                    loading="lazy"
                                    className="mx-auto h-24 w-24 object-contain"
                                />
                                <p className="mt-3 font-medium capitalize">
                                    {item.name}
                                </p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="flex flex-col items-start justify-between gap-5 rounded-[2rem] bg-[#1f5138] p-6 text-white sm:flex-row sm:items-center sm:p-10">
                    <div>
                        <p className="text-sm tracking-[0.2em] text-[#b9d9c5] uppercase">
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
                        className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-medium text-[#1f5138]"
                    >
                        {generation > 1 && <ArrowLeft className="h-4 w-4" />}
                        Next chapter
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </section>
            </div>
        </>
    );
}
