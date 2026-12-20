import { Head, router } from '@inertiajs/react';
import { SearchX, SlidersHorizontal, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import EmptyState from '@/components/pokedex/empty-state';
import Pagination from '@/components/pokedex/pagination';
import PokemonGrid from '@/components/pokedex/pokemon-grid';
import SearchBar from '@/components/pokedex/search-bar';
import SectionHeading from '@/components/pokedex/section-heading';
import TypeFilter from '@/components/pokedex/type-filter';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { typeStyle } from '@/lib/pokemon-types';
import { index } from '@/routes/pokedex';
import type {
    Paginated,
    PokedexFilters,
    PokemonCard as PokemonCardData,
} from '@/types';

// Only the grid and the filter echo change between searches; the type list never does.
const refresh = ['pokemon', 'filters'];

const key = (q: string, t: string | null) => `${q}\u0000${t ?? ''}`;

export default function PokedexIndex({
    pokemon,
    filters,
    types,
}: {
    pokemon: Paginated<PokemonCardData>;
    filters: PokedexFilters;
    types: string[];
}) {
    const [search, setSearch] = useState(filters.q);
    const [type, setType] = useState<string | null>(filters.type);
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    // The search + type we last asked the server for (or were told about by the URL).
    const lastRequested = useRef(key(filters.q, filters.type));

    const hasFilters = search.trim() !== '' || type !== null;

    const { total, from, to } = pokemon;
    const summary =
        total === 0 || from === null || to === null
            ? 'No Pokémon match'
            : `Showing ${from.toLocaleString()}–${to.toLocaleString()} of ${total.toLocaleString()} Pokémon`;

    /** Ask the server for this search + type (the page resets to 1). */
    const apply = useCallback((rawSearch: string, nextType: string | null) => {
        const q = rawSearch.trim();
        const next = key(q, nextType);

        // Typing a space, or the echo of our own request, shouldn't fire another visit.
        if (next === lastRequested.current) {
            return;
        }

        lastRequested.current = next;

        router.get(
            index.url(),
            { q: q || undefined, type: nextType ?? undefined },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
                only: refresh,
            },
        );
    }, []);

    // Search as you type, after a short pause.
    useEffect(() => {
        const timer = setTimeout(() => apply(search, type), 300);

        return () => clearTimeout(timer);
    }, [search, type, apply]);

    function changeType(next: string | null) {
        setType(next);
        setFiltersOpen(false);
        apply(search, next);
    }

    // Back/forward changes the URL, and the server echoes it in `filters`. The echo of a request we
    // made ourselves must NOT be copied into the inputs: the person may have typed more since, and
    // mirroring it back would eat those keystrokes.
    useEffect(() => {
        const incoming = key(filters.q, filters.type);

        if (incoming === lastRequested.current) {
            return;
        }

        lastRequested.current = incoming;
        setSearch(filters.q);
        setType(filters.type);
    }, [filters.q, filters.type]);

    function clearFilters() {
        setSearch('');
        setType(null);
        apply('', null);
    }

    // Skeletons while a search/filter/page request is in flight. A short delay avoids
    // a flash of placeholders when the answer comes straight from the cache.
    useEffect(() => {
        let skeletonTimer: ReturnType<typeof setTimeout> | undefined;

        const stopStart = router.on('start', (event) => {
            if (event.detail.visit.url.pathname === index.definition.url) {
                skeletonTimer = setTimeout(() => setLoading(true), 120);
            }
        });
        const stopFinish = router.on('finish', () => {
            clearTimeout(skeletonTimer);
            setLoading(false);
        });

        return () => {
            clearTimeout(skeletonTimer);
            stopStart();
            stopFinish();
        };
    }, []);

    return (
        <>
            <Head title="Pokédex" />

            <div className="bg-brand-glow">
                <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
                    <SectionHeading
                        as="h1"
                        eyebrow="National Pokédex"
                        title="Find your next favorite Pokémon"
                        description="Search by name or Pokédex number, narrow things down by type, and open any Pokémon for its stats, abilities and evolutions."
                        className="animate-fade-up"
                    />

                    <div className="mt-6 space-y-3">
                        <div className="flex gap-2">
                            <SearchBar
                                value={search}
                                onChange={setSearch}
                                className="min-w-0 flex-1"
                            />

                            {/* Below md the type chips live in a bottom sheet. */}
                            <Sheet
                                open={filtersOpen}
                                onOpenChange={setFiltersOpen}
                            >
                                <SheetTrigger asChild>
                                    <Button
                                        variant="outline"
                                        className="relative h-12 gap-2 rounded-xl px-4 md:hidden"
                                        data-test="filters-trigger"
                                    >
                                        <SlidersHorizontal aria-hidden="true" />
                                        Type
                                        {type && (
                                            <>
                                                <span
                                                    className="size-2 rounded-full bg-primary"
                                                    aria-hidden="true"
                                                />
                                                <span className="sr-only">
                                                    (filter active)
                                                </span>
                                            </>
                                        )}
                                    </Button>
                                </SheetTrigger>
                                <SheetContent
                                    side="bottom"
                                    className="max-h-[85vh] gap-0 overflow-y-auto rounded-t-2xl"
                                >
                                    <SheetHeader className="text-left">
                                        <SheetTitle>Filter by type</SheetTitle>
                                        <SheetDescription>
                                            Pick a type to see only those
                                            Pokémon.
                                        </SheetDescription>
                                    </SheetHeader>
                                    <div className="px-4 pb-6">
                                        <TypeFilter
                                            value={type}
                                            onChange={changeType}
                                            types={types}
                                            size="lg"
                                        />
                                    </div>
                                </SheetContent>
                            </Sheet>
                        </div>

                        <TypeFilter
                            value={type}
                            onChange={changeType}
                            types={types}
                            className="hidden md:flex"
                        />
                    </div>

                    <div className="mt-6 flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        <p aria-live="polite" data-test="results-summary">
                            {summary}
                            {filters.q && (
                                <>
                                    {' '}
                                    for “
                                    <span className="font-medium text-foreground">
                                        {filters.q}
                                    </span>
                                    ”
                                </>
                            )}
                            {filters.type && (
                                <>
                                    {' '}
                                    in{' '}
                                    <span className="font-medium text-foreground">
                                        {typeStyle(filters.type).label}
                                    </span>
                                </>
                            )}
                        </p>
                        {hasFilters && pokemon.data.length > 0 && (
                            <Button
                                variant="ghost"
                                size="sm"
                                className="min-h-11 sm:min-h-8"
                                data-test="clear-filters"
                                onClick={clearFilters}
                            >
                                <X aria-hidden="true" />
                                Clear filters
                            </Button>
                        )}
                    </div>

                    {loading || pokemon.data.length > 0 ? (
                        <PokemonGrid
                            pokemon={pokemon.data}
                            loading={loading}
                            className="mt-2"
                        />
                    ) : (
                        <EmptyState
                            icon={SearchX}
                            title="No Pokémon found"
                            description="Nothing matches that search. Check the spelling, try a Pokédex number, or loosen the type filter."
                            className="mt-2"
                        >
                            <Button
                                data-test="empty-clear"
                                onClick={clearFilters}
                            >
                                Clear filters
                            </Button>
                        </EmptyState>
                    )}

                    <Pagination
                        page={pokemon}
                        only={refresh}
                        className="mt-10"
                    />
                </div>
            </div>
        </>
    );
}
