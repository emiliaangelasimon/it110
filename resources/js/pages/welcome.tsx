import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    ChartNoAxesColumn,
    CloudOff,
    FolderHeart,
    GitBranch,
    Heart,
    NotebookPen,
    Sparkles,
} from 'lucide-react';
import type { CSSProperties } from 'react';
import EmptyState from '@/components/pokedex/empty-state';
import PokeballLogo from '@/components/pokedex/pokeball-logo';
import PokemonCardView from '@/components/pokedex/pokemon-card';
import Reveal from '@/components/pokedex/reveal';
import SectionHeading from '@/components/pokedex/section-heading';
import { Button } from '@/components/ui/button';
import { typeStyle } from '@/lib/pokemon-types';
import { login, register } from '@/routes';
import { index as collections } from '@/routes/collections';
import { index as favorites } from '@/routes/favorites';
import { index as pokedex } from '@/routes/pokedex';
import type { PokemonCard, User } from '@/types';

const heroPositions = [
    'left-[4%] top-[8%] w-[46%]',
    'right-[2%] top-[22%] w-[50%]',
    'left-[24%] bottom-[0%] w-[44%]',
];

const explainers = [
    {
        icon: Sparkles,
        title: 'Abilities, explained',
        body: 'Every Pokémon has abilities that change how it fights. Each one is described in plain language, and hidden abilities are clearly marked.',
    },
    {
        icon: ChartNoAxesColumn,
        title: 'Base stats at a glance',
        body: 'HP, Attack, Defense, Special Attack, Special Defense and Speed appear as simple bars with a total, so comparing two Pokémon takes seconds.',
    },
    {
        icon: GitBranch,
        title: 'Full evolution chains',
        body: 'Follow a Pokémon from its first form to its last, including branching families, and jump to any stage with a tap.',
    },
];

const perks = [
    {
        icon: Heart,
        title: 'Favorites',
        body: 'Tap the heart on any Pokémon to save it. Your shortlist is one click away, newest first.',
    },
    {
        icon: FolderHeart,
        title: 'Collections',
        body: 'Group Pokémon into teams, themes or wish lists. Each collection gets its own artwork preview.',
    },
    {
        icon: NotebookPen,
        title: 'Private notes',
        body: 'Jot down strategies, where you caught one, or anything worth remembering. Only you can see them.',
    },
];

const heroButton = 'h-12 min-h-11 rounded-full px-7 text-base';
const bandGhostButton = `${heroButton} text-primary-foreground hover:bg-white/15 hover:text-primary-foreground`;

export default function Welcome({
    featured,
    types,
}: {
    /** Today's six picks; empty when PokéAPI could not be reached. */
    featured: PokemonCard[];
    /** Every Pokémon type; empty when PokéAPI could not be reached. */
    types: string[];
}) {
    const page = usePage();
    const user = page.props.auth.user as User | null;
    const heroPicks = featured.slice(0, 3);

    return (
        <>
            <Head title="Discover, collect and learn" />

            {/* Hero */}
            <section className="relative overflow-hidden bg-brand-glow">
                <PokeballLogo
                    className="pointer-events-none absolute -top-32 -right-32 size-[30rem] opacity-[0.05]"
                    aria-hidden="true"
                />

                <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-24">
                    <div className="animate-fade-up space-y-6">
                        <p className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-xs font-semibold tracking-wide text-primary backdrop-blur-sm">
                            <span className="size-1.5 rounded-full bg-primary" />
                            Powered by live data from PokéAPI
                        </p>
                        <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                            Every Pokémon, in one{' '}
                            <span className="text-primary">
                                beautiful Pokédex.
                            </span>
                        </h1>
                        <p className="max-w-xl text-lg text-pretty text-muted-foreground sm:text-xl">
                            Search the whole National Pokédex, learn what makes
                            each Pokémon special, and build collections that are
                            truly yours.
                        </p>
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <Button asChild size="lg" className={heroButton}>
                                <Link href={pokedex()} data-test="cta-pokedex">
                                    Open the Pokédex
                                    <ArrowRight aria-hidden="true" />
                                </Link>
                            </Button>
                            {!user ? (
                                <Button
                                    asChild
                                    size="lg"
                                    variant="outline"
                                    className={heroButton}
                                >
                                    <Link
                                        href={register()}
                                        data-test="cta-register"
                                    >
                                        Create a free account
                                    </Link>
                                </Button>
                            ) : (
                                <Button
                                    asChild
                                    size="lg"
                                    variant="outline"
                                    className={heroButton}
                                >
                                    <Link
                                        href={collections()}
                                        data-test="cta-collections"
                                    >
                                        My collections
                                    </Link>
                                </Button>
                            )}
                        </div>
                        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                            <li>Search by name or number</li>
                            <li>Filter by type</li>
                            <li>Evolution chains</li>
                        </ul>
                    </div>

                    {/* Floating artwork of today's picks (or a Pokéball when none loaded). */}
                    <div
                        className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none"
                        aria-hidden="true"
                    >
                        <div className="absolute inset-[8%] rounded-full bg-linear-to-br from-primary/20 via-primary/5 to-transparent" />
                        {heroPicks.length > 0 ? (
                            heroPicks.map((pick, i) => (
                                <img
                                    key={pick.id}
                                    src={pick.artwork}
                                    alt=""
                                    width={475}
                                    height={475}
                                    decoding="async"
                                    className={`absolute animate-float drop-shadow-2xl ${heroPositions[i]}`}
                                    style={
                                        {
                                            '--delay': `${i * 700}ms`,
                                        } as CSSProperties
                                    }
                                />
                            ))
                        ) : (
                            <PokeballLogo className="absolute inset-[12%] animate-float drop-shadow-xl" />
                        )}
                    </div>
                </div>
            </section>

            {/* 1. Discover */}
            <section
                className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20"
                aria-labelledby="discover-heading"
            >
                <Reveal>
                    <SectionHeading
                        headingId="discover-heading"
                        eyebrow="01 · Discover"
                        title="Discover the Pokémon World"
                        description="Over a thousand Pokémon, each with official artwork, types and a full profile. Here are six to get you started. The picks change every day."
                    />
                </Reveal>

                {featured.length > 0 ? (
                    <div
                        className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6"
                        data-test="featured"
                    >
                        {featured.map((pokemon, index) => (
                            <Reveal key={pokemon.id} delay={index * 70}>
                                <PokemonCardView pokemon={pokemon} />
                            </Reveal>
                        ))}
                    </div>
                ) : (
                    <div className="mt-8" data-test="featured-empty">
                        <EmptyState
                            icon={CloudOff}
                            title="Today's picks are taking a break"
                            description="We couldn't reach the Pokémon data just now. The Pokédex will have everything again in a moment."
                        >
                            <Button asChild className="min-h-11">
                                <Link href={pokedex()}>Open the Pokédex</Link>
                            </Button>
                        </EmptyState>
                    </div>
                )}
            </section>

            {/* 2. Explore and learn */}
            <section
                className="border-y bg-muted/40"
                aria-labelledby="explore-heading"
            >
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
                    <Reveal>
                        <SectionHeading
                            headingId="explore-heading"
                            eyebrow="02 · Explore"
                            title="Explore and Learn"
                            description="Pick a type to see everything of that kind, then open any Pokémon to learn what it can do."
                        />
                    </Reveal>

                    <Reveal className="mt-8" delay={80}>
                        <h3 className="mb-3 text-sm font-semibold">
                            Browse by type
                        </h3>
                        {types.length > 0 ? (
                            <ul className="flex flex-wrap gap-2">
                                {types.map((type) => (
                                    <li key={type}>
                                        <Link
                                            href={pokedex({ query: { type } })}
                                            className="inline-flex h-11 items-center gap-2 rounded-full border bg-background px-4 text-sm font-medium shadow-xs transition-colors outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/60 sm:h-10"
                                            data-test={`browse-type-${type}`}
                                        >
                                            <span
                                                className="size-2.5 rounded-full ring-1 ring-black/10"
                                                style={{
                                                    backgroundColor:
                                                        typeStyle(type).bg,
                                                }}
                                                aria-hidden="true"
                                            />
                                            {typeStyle(type).label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-muted-foreground">
                                The type list isn&apos;t available right now.{' '}
                                <Link
                                    href={pokedex()}
                                    className="font-medium text-primary underline-offset-4 hover:underline"
                                >
                                    Browse the whole Pokédex
                                </Link>{' '}
                                instead.
                            </p>
                        )}
                    </Reveal>

                    <div className="mt-10 grid gap-4 md:grid-cols-3">
                        {explainers.map((item, index) => (
                            <Reveal
                                as="article"
                                key={item.title}
                                delay={index * 90}
                                className="rounded-2xl border bg-card p-6 shadow-sm"
                            >
                                <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <item.icon
                                        className="size-6"
                                        aria-hidden="true"
                                    />
                                </div>
                                <h3 className="text-lg font-semibold">
                                    {item.title}
                                </h3>
                                <p className="mt-2 text-sm text-pretty text-muted-foreground">
                                    {item.body}
                                </p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Build your collection */}
            <section
                className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20"
                aria-labelledby="collect-heading"
            >
                <Reveal>
                    <SectionHeading
                        headingId="collect-heading"
                        eyebrow="03 · Collect"
                        title="Build Your Collection"
                        description="Make the Pokédex your own. Save favorites, organise Pokémon into collections, and keep notes as you go."
                    />
                </Reveal>

                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    {perks.map((item, index) => (
                        <Reveal
                            as="article"
                            key={item.title}
                            delay={index * 90}
                            className="flex gap-4 rounded-2xl border bg-card p-6 shadow-sm md:flex-col"
                        >
                            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <item.icon
                                    className="size-6"
                                    aria-hidden="true"
                                />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">
                                    {item.title}
                                </h3>
                                <p className="mt-1 text-sm text-pretty text-muted-foreground">
                                    {item.body}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <Reveal className="relative mt-10 overflow-hidden rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12">
                    <PokeballLogo
                        className="pointer-events-none absolute -right-10 -bottom-12 size-56 opacity-15"
                        aria-hidden="true"
                    />
                    <div className="relative mx-auto max-w-2xl space-y-4">
                        <h3 className="text-2xl font-bold text-balance sm:text-3xl">
                            {user
                                ? `Welcome back, ${user.name.split(' ')[0]}.`
                                : 'Ready to start your collection?'}
                        </h3>
                        <p className="text-pretty text-primary-foreground/90">
                            {user
                                ? 'Pick up where you left off with your favorites and collections.'
                                : "It's free, and it takes less than a minute."}
                        </p>
                        <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                            {user ? (
                                <>
                                    <Button
                                        asChild
                                        size="lg"
                                        variant="secondary"
                                        className={heroButton}
                                    >
                                        <Link
                                            href={collections()}
                                            data-test="band-collections"
                                        >
                                            My collections
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        size="lg"
                                        variant="ghost"
                                        className={bandGhostButton}
                                    >
                                        <Link
                                            href={favorites()}
                                            data-test="band-favorites"
                                        >
                                            My favorites
                                        </Link>
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Button
                                        asChild
                                        size="lg"
                                        variant="secondary"
                                        className={heroButton}
                                    >
                                        <Link
                                            href={register()}
                                            data-test="band-register"
                                        >
                                            Create a free account
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        size="lg"
                                        variant="ghost"
                                        className={bandGhostButton}
                                    >
                                        <Link
                                            href={login()}
                                            data-test="band-login"
                                        >
                                            I already have an account
                                        </Link>
                                    </Button>
                                </>
                            )}
                        </div>
                    </div>
                </Reveal>
            </section>
        </>
    );
}
