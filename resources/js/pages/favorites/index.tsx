import { Head, Link } from '@inertiajs/react';
import { Heart } from 'lucide-react';
import EmptyState from '@/components/pokedex/empty-state';
import Pagination from '@/components/pokedex/pagination';
import PokemonGrid from '@/components/pokedex/pokemon-grid';
import SectionHeading from '@/components/pokedex/section-heading';
import { Button } from '@/components/ui/button';
import { index as pokedex } from '@/routes/pokedex';
import type { Paginated, PokemonCard } from '@/types';

export default function FavoritesIndex({
    pokemon,
}: {
    pokemon: Paginated<PokemonCard>;
}) {
    const { total, from, to } = pokemon;
    const summary =
        total === 0
            ? ''
            : total === 1
              ? '1 favorite'
              : `Showing ${from}–${to} of ${total} favorites`;

    return (
        <>
            <Head title="My favorites" />

            <div className="bg-brand-glow">
                <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
                    <SectionHeading
                        as="h1"
                        eyebrow="Your shortlist"
                        title="My favorites"
                        description="The Pokémon you've hearted, newest first. Tap the heart again to take one off the list."
                        className="animate-fade-up"
                    />

                    {summary && (
                        <p
                            className="mt-6 text-sm text-muted-foreground"
                            aria-live="polite"
                            data-test="favorites-summary"
                        >
                            {summary}
                        </p>
                    )}

                    {pokemon.data.length > 0 ? (
                        <PokemonGrid pokemon={pokemon.data} className="mt-3" />
                    ) : (
                        <EmptyState
                            icon={Heart}
                            title="No favorites yet"
                            description="Heart a Pokémon from the Pokédex or its detail page and it will show up here."
                            className="mt-6"
                        >
                            <Button asChild className="min-h-11">
                                <Link
                                    href={pokedex()}
                                    data-test="browse-pokedex"
                                >
                                    Browse the Pokédex
                                </Link>
                            </Button>
                        </EmptyState>
                    )}

                    <Pagination page={pokemon} className="mt-10" />
                </div>
            </div>
        </>
    );
}
