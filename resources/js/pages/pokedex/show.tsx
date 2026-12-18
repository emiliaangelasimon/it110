import { Deferred, Head, Link, router } from '@inertiajs/react';
import { ChevronLeft, ChevronRight, Ruler, Weight } from 'lucide-react';
import type { CSSProperties } from 'react';
import { useState } from 'react';
import AbilityList from '@/components/pokedex/ability-list';
import CollectionPicker from '@/components/pokedex/collection-picker';
import ErrorState from '@/components/pokedex/error-state';
import EvolutionChain from '@/components/pokedex/evolution-chain';
import FavoriteButton from '@/components/pokedex/favorite-button';
import NoteEditor from '@/components/pokedex/note-editor';
import PokeballLogo from '@/components/pokedex/pokeball-logo';
import StatBar from '@/components/pokedex/stat-bar';
import TypeBadge from '@/components/pokedex/type-badge';
import { Skeleton } from '@/components/ui/skeleton';
import { backdropFor, dexNumber, typeStyle } from '@/lib/pokemon-types';
import { index, show } from '@/routes/pokedex';
import type {
    CollectionMembership,
    EvolutionNode,
    PokemonDetail,
    PokemonNote,
} from '@/types';

type Props = {
    pokemon: PokemonDetail;
    isFavorite: boolean;
    note: PokemonNote | null;
    collections: CollectionMembership[];
    // Deferred: absent on first paint, then filled in (or rescued if the API fails).
    evolution?: EvolutionNode | null;
    abilityEffects?: Record<string, string | null>;
};

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties;

const navLink =
    'inline-flex min-h-11 items-center gap-1 rounded-lg border bg-background px-3 text-sm font-medium hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:outline-none';

/** Remounted per Pokémon (keyed) so prev/next starts fresh: notes, dialogs, stat animation. */
function PokemonDetailView({
    pokemon,
    note,
    collections,
    evolution,
    abilityEffects,
}: Props) {
    const [imageFailed, setImageFailed] = useState(false);

    const accent = typeStyle(pokemon.types[0] ?? 'normal').bg;
    const statTotal = pokemon.stats.reduce((sum, stat) => sum + stat.value, 0);
    const doesNotEvolve = !evolution || evolution.children.length === 0;

    return (
        <div className="bg-brand-glow">
            <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
                <nav
                    className="mb-4 flex items-center justify-between gap-2"
                    aria-label="Pokémon navigation"
                >
                    <Link
                        href={index()}
                        className="inline-flex min-h-11 items-center gap-1 rounded-md pr-2 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:outline-none"
                    >
                        <ChevronLeft className="size-4" aria-hidden="true" />
                        All Pokémon
                    </Link>
                    <div className="flex items-center gap-1">
                        {pokemon.prev_id && (
                            <Link
                                href={show(pokemon.prev_id)}
                                rel="prev"
                                className={navLink}
                                data-test="prev-pokemon"
                            >
                                <ChevronLeft
                                    className="size-4"
                                    aria-hidden="true"
                                />
                                <span className="sr-only">
                                    Previous Pokémon
                                </span>
                                {dexNumber(pokemon.prev_id)}
                            </Link>
                        )}
                        {pokemon.next_id && (
                            <Link
                                href={show(pokemon.next_id)}
                                rel="next"
                                className={navLink}
                                data-test="next-pokemon"
                            >
                                <span className="sr-only">Next Pokémon</span>
                                {dexNumber(pokemon.next_id)}
                                <ChevronRight
                                    className="size-4"
                                    aria-hidden="true"
                                />
                            </Link>
                        )}
                    </div>
                </nav>

                {/* Hero */}
                <section
                    className="grid animate-fade-up overflow-hidden rounded-3xl border bg-card shadow-sm md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
                    aria-labelledby="pokemon-name"
                >
                    <div
                        className="relative flex aspect-square items-center justify-center overflow-hidden md:aspect-auto md:min-h-[26rem]"
                        style={{ background: backdropFor(pokemon.types) }}
                    >
                        <PokeballLogo
                            className="absolute -right-12 -bottom-12 size-72 opacity-20"
                            aria-hidden="true"
                        />
                        {imageFailed ? (
                            <PokeballLogo
                                className="relative z-10 size-1/2 opacity-60"
                                role="img"
                                aria-label={`No artwork available for ${pokemon.name}`}
                            />
                        ) : (
                            <img
                                src={pokemon.artwork}
                                alt={`Official artwork of ${pokemon.name}`}
                                width={475}
                                height={475}
                                decoding="async"
                                className="relative z-10 size-4/5 max-w-sm object-contain drop-shadow-2xl"
                                data-test="pokemon-artwork"
                                onError={() => setImageFailed(true)}
                            />
                        )}
                        <span className="absolute top-4 left-4 z-10 rounded-full bg-black/40 px-3 py-1 text-sm font-semibold text-white tabular-nums backdrop-blur-sm">
                            {dexNumber(pokemon.id)}
                        </span>
                    </div>

                    <div className="flex flex-col gap-5 p-6 sm:p-8">
                        <div className="space-y-2">
                            <h1
                                id="pokemon-name"
                                className="text-4xl font-extrabold tracking-tight sm:text-5xl"
                            >
                                {pokemon.name}
                            </h1>
                            {pokemon.genus && (
                                <p className="text-base text-muted-foreground">
                                    {pokemon.genus}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {pokemon.types.map((type) => (
                                <TypeBadge key={type} type={type} size="lg" />
                            ))}
                        </div>

                        <p
                            className="text-pretty text-muted-foreground"
                            data-test="pokemon-description"
                        >
                            {pokemon.description ?? 'No description available.'}
                        </p>

                        <dl className="grid grid-cols-2 gap-3">
                            <div className="rounded-xl bg-muted/60 p-3">
                                <dt className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                                    <Ruler
                                        className="size-3.5"
                                        aria-hidden="true"
                                    />
                                    Height
                                </dt>
                                <dd className="text-lg font-semibold tabular-nums">
                                    {pokemon.height_m.toFixed(1)} m
                                </dd>
                            </div>
                            <div className="rounded-xl bg-muted/60 p-3">
                                <dt className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                                    <Weight
                                        className="size-3.5"
                                        aria-hidden="true"
                                    />
                                    Weight
                                </dt>
                                <dd className="text-lg font-semibold tabular-nums">
                                    {pokemon.weight_kg.toFixed(1)} kg
                                </dd>
                            </div>
                        </dl>

                        <div className="flex flex-wrap items-center gap-2">
                            <FavoriteButton
                                pokemonId={pokemon.id}
                                label={pokemon.name}
                                variant="solid"
                                showLabel
                                only={['isFavorite', 'favoriteIds']}
                            />
                            <CollectionPicker
                                pokemonId={pokemon.id}
                                pokemonName={pokemon.name}
                                collections={collections}
                            />
                        </div>
                    </div>
                </section>

                <div className="mt-6 grid gap-6 lg:grid-cols-2">
                    <section
                        className="animate-fade-up rounded-3xl border bg-card p-6 shadow-sm"
                        style={delay(80)}
                        aria-labelledby="stats-heading"
                    >
                        <div className="mb-4 flex items-baseline justify-between">
                            <h2
                                id="stats-heading"
                                className="text-lg font-bold"
                            >
                                Base stats
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                Total{' '}
                                <span className="font-semibold text-foreground tabular-nums">
                                    {statTotal}
                                </span>
                            </p>
                        </div>
                        <div className="space-y-3" data-test="stats">
                            {pokemon.stats.map((stat) => (
                                <StatBar
                                    key={stat.name}
                                    name={stat.name}
                                    value={stat.value}
                                    color={accent}
                                />
                            ))}
                        </div>
                    </section>

                    <section
                        className="animate-fade-up rounded-3xl border bg-card p-6 shadow-sm"
                        style={delay(140)}
                        aria-labelledby="abilities-heading"
                    >
                        <h2
                            id="abilities-heading"
                            className="mb-4 text-lg font-bold"
                        >
                            Abilities
                        </h2>
                        <AbilityList
                            abilities={pokemon.abilities}
                            effects={abilityEffects}
                        />
                    </section>

                    <section
                        className="animate-fade-up rounded-3xl border bg-card p-6 shadow-sm lg:col-span-2"
                        style={delay(200)}
                        aria-labelledby="evolution-heading"
                    >
                        <h2
                            id="evolution-heading"
                            className="mb-4 text-lg font-bold"
                        >
                            Evolution chain
                        </h2>
                        <Deferred
                            data="evolution"
                            fallback={
                                <div
                                    className="flex flex-wrap items-center gap-3"
                                    aria-busy="true"
                                    data-test="evolution-skeleton"
                                >
                                    <Skeleton className="h-36 w-28 rounded-2xl" />
                                    <Skeleton className="h-5 w-5" />
                                    <Skeleton className="h-36 w-28 rounded-2xl" />
                                    <Skeleton className="h-5 w-5" />
                                    <Skeleton className="h-36 w-28 rounded-2xl" />
                                </div>
                            }
                            rescue={
                                <ErrorState
                                    inline
                                    retryable
                                    title="Couldn't load the evolution chain"
                                    message="The Pokémon service didn't answer in time."
                                    onRetry={() =>
                                        router.reload({ only: ['evolution'] })
                                    }
                                />
                            }
                        >
                            {doesNotEvolve ? (
                                <p
                                    className="text-sm text-muted-foreground"
                                    data-test="no-evolution"
                                >
                                    {pokemon.name} doesn&apos;t evolve.
                                </p>
                            ) : (
                                <div className="overflow-x-auto pb-2">
                                    {evolution && (
                                        <EvolutionChain
                                            node={evolution}
                                            currentId={pokemon.id}
                                            className="w-fit min-w-full justify-center"
                                        />
                                    )}
                                </div>
                            )}
                        </Deferred>
                    </section>

                    <section
                        className="animate-fade-up rounded-3xl border bg-card p-6 shadow-sm lg:col-span-2"
                        style={delay(260)}
                        aria-labelledby="notes-heading"
                    >
                        <h2
                            id="notes-heading"
                            className="mb-4 text-lg font-bold"
                        >
                            My notes
                        </h2>
                        <NoteEditor
                            pokemonId={pokemon.id}
                            pokemonName={pokemon.name}
                            note={note}
                        />
                    </section>
                </div>
            </div>
        </div>
    );
}

export default function PokedexShow(props: Props) {
    const { pokemon } = props;

    return (
        <>
            <Head title={`${pokemon.name} ${dexNumber(pokemon.id)}`} />
            <PokemonDetailView key={pokemon.id} {...props} />
        </>
    );
}
