import { Head, Link } from '@inertiajs/react';
import { ArrowRight, BookOpen, Heart, Sparkles } from 'lucide-react';
import PokemonArtwork from '@/components/pokemon-artwork';
import { dashboard } from '@/routes';
import { index as favorites } from '@/routes/favorites';
import { chapter, index as pokemon } from '@/routes/pokemon';

const starters = [
    { id: 1, name: 'Bulbasaur', type: 'Grass · Poison' },
    { id: 4, name: 'Charmander', type: 'Fire' },
    { id: 7, name: 'Squirtle', type: 'Water' },
];

export default function Dashboard() {
    return (
        <>
            <Head title="Your journey" />
            <div className="mx-auto max-w-7xl p-5 sm:p-8">
                <section className="relative overflow-hidden rounded-3xl bg-secondary p-6 text-white sm:p-10">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 overflow-hidden"
                    >
                        <div className="absolute -top-20 -right-10 size-64 rounded-full border-[36px] border-white/5" />
                        <PokemonArtwork
                            id={133}
                            name=""
                            width={220}
                            height={220}
                            className="pokemon-float absolute right-4 bottom-[-2rem] hidden w-44 opacity-35 sm:block lg:right-10 lg:w-52"
                        />
                        <PokemonArtwork
                            id={25}
                            name=""
                            width={120}
                            height={120}
                            className="pokemon-float absolute right-[30%] bottom-3 hidden w-24 opacity-75 lg:block"
                        />
                        <PokemonArtwork
                            id={39}
                            name=""
                            width={100}
                            height={100}
                            className="pokemon-float absolute top-5 right-[20%] hidden w-20 opacity-70 lg:block"
                        />
                    </div>
                    <div className="relative z-10 max-w-2xl">
                        <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-accent uppercase">
                            <Sparkles className="size-4" />
                            Trainer dashboard
                        </p>
                        <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                            Your journey,
                            <br />
                            your Pokédex.
                        </h1>
                        <p className="mt-4 max-w-xl leading-7 text-white/70">
                            Pick up where curiosity takes you. Discover new
                            Pokémon, revisit a generation, or build your
                            favorites collection.
                        </p>
                        <div className="mt-7 flex flex-wrap gap-3">
                            <Link
                                href={pokemon()}
                                className="pokemon-button inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:bg-accent hover:text-accent-foreground"
                            >
                                Explore the Pokédex
                                <ArrowRight className="size-4" />
                            </Link>
                            <Link
                                href={chapter(1)}
                                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white"
                            >
                                <BookOpen className="size-4" />
                                Start at Kanto
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="py-10">
                    <div className="flex items-end justify-between gap-4">
                        <div>
                            <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">
                                A good place to begin
                            </p>
                            <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                                Choose a first partner
                            </h2>
                        </div>
                        <Link
                            href={chapter(1)}
                            className="hidden items-center gap-2 text-sm font-bold sm:inline-flex"
                        >
                            Explore Kanto
                            <ArrowRight className="size-4" />
                        </Link>
                    </div>

                    <div className="mt-6 grid gap-4 md:grid-cols-3">
                        {starters.map((starter) => (
                            <Link
                                key={starter.id}
                                href={chapter(1)}
                                className="pokemon-shadow group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-1 hover:border-primary/30 sm:p-5"
                            >
                                <div className="flex size-24 shrink-0 items-center justify-center rounded-xl bg-background">
                                    <PokemonArtwork
                                        id={starter.id}
                                        name={starter.name}
                                        width={96}
                                        height={96}
                                        className="size-20 object-contain transition group-hover:scale-105"
                                    />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h3 className="font-bold">
                                        {starter.name}
                                    </h3>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {starter.type}
                                    </p>
                                    <p className="mt-3 text-xs font-semibold tracking-wider text-muted-foreground">
                                        #{String(starter.id).padStart(4, '0')}
                                    </p>
                                </div>
                                <ArrowRight className="size-4 shrink-0 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" />
                            </Link>
                        ))}
                    </div>
                </section>

                <section className="grid gap-4 sm:grid-cols-2">
                    <Link
                        href={pokemon()}
                        className="rounded-2xl border border-border bg-card p-6 transition hover:border-primary/40"
                    >
                        <Sparkles className="size-5 text-primary" />
                        <h2 className="mt-4 font-bold">Browse the Pokédex</h2>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            Search your way through the National Pokédex.
                        </p>
                    </Link>
                    <Link
                        href={favorites()}
                        className="rounded-2xl border border-border bg-card p-6 transition hover:border-primary/40"
                    >
                        <Heart className="size-5 text-primary" />
                        <h2 className="mt-4 font-bold">Your favorites</h2>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            Keep the Pokémon you love close at hand.
                        </p>
                    </Link>
                </section>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
