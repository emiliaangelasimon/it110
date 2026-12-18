import type { ReactNode } from 'react';
import { Fragment } from 'react';
import PokemonCard from '@/components/pokedex/pokemon-card';
import PokemonCardSkeleton from '@/components/pokedex/pokemon-card-skeleton';
import { cn } from '@/lib/utils';
import type { PokemonCard as PokemonCardData } from '@/types';

export default function PokemonGrid({
    pokemon,
    loading = false,
    skeletonCount = 24,
    renderCard,
    className,
}: {
    pokemon: PokemonCardData[];
    /** Show placeholder cards instead of the Pokémon (a request is in flight). */
    loading?: boolean;
    skeletonCount?: number;
    /** Pages can swap the card for one with extra actions. */
    renderCard?: (pokemon: PokemonCardData, index: number) => ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6',
                className,
            )}
            aria-busy={loading}
        >
            {loading
                ? Array.from({ length: skeletonCount }, (_, n) => (
                      <PokemonCardSkeleton key={`s${n}`} />
                  ))
                : pokemon.map((item, index) =>
                      renderCard ? (
                          <Fragment key={item.id}>
                              {renderCard(item, index)}
                          </Fragment>
                      ) : (
                          <PokemonCard
                              key={item.id}
                              pokemon={item}
                              index={index}
                          />
                      ),
                  )}
        </div>
    );
}
