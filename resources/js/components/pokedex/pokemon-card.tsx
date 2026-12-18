import { Link } from '@inertiajs/react';
import type { CSSProperties, ReactNode } from 'react';
import { useState } from 'react';
import FavoriteButton from '@/components/pokedex/favorite-button';
import PokeballLogo from '@/components/pokedex/pokeball-logo';
import TypeBadge from '@/components/pokedex/type-badge';
import { backdropFor, dexNumber } from '@/lib/pokemon-types';
import { show } from '@/routes/pokedex';
import type { PokemonCard as PokemonCardData } from '@/types';

export default function PokemonCard({
    pokemon,
    index = 0,
    showFavorite = true,
    actions,
}: {
    pokemon: PokemonCardData;
    /** Position in the grid; staggers the entrance animation. */
    index?: number;
    showFavorite?: boolean;
    /** Extra controls under the heart (the collection page puts "remove" here). */
    actions?: ReactNode;
}) {
    const [imageFailed, setImageFailed] = useState(false);

    return (
        <article
            className="group relative animate-fade-up"
            style={
                { '--delay': `${Math.min(index, 11) * 40}ms` } as CSSProperties
            }
            data-test="pokemon-card"
        >
            <Link
                href={show(pokemon.id)}
                className="block card-lift overflow-hidden rounded-2xl border bg-card shadow-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
            >
                <div
                    className="relative aspect-square overflow-hidden"
                    style={{ background: backdropFor(pokemon.types) }}
                >
                    <PokeballLogo
                        className="absolute -right-8 -bottom-8 size-36 opacity-20"
                        aria-hidden="true"
                    />
                    {imageFailed ? (
                        <PokeballLogo
                            className="absolute inset-0 m-auto size-1/2 opacity-60"
                            aria-hidden="true"
                        />
                    ) : (
                        <img
                            src={pokemon.artwork}
                            alt=""
                            width={475}
                            height={475}
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 size-full object-contain p-4 drop-shadow-xl transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
                            onError={() => setImageFailed(true)}
                        />
                    )}
                    <span className="absolute top-2 left-2 rounded-full bg-black/40 px-2 py-0.5 text-[11px] font-semibold text-white tabular-nums backdrop-blur-sm">
                        {dexNumber(pokemon.id)}
                    </span>
                </div>
                <div className="space-y-2 p-3">
                    <h3 className="truncate text-sm font-semibold sm:text-base">
                        {pokemon.name}
                    </h3>
                    <div className="flex flex-wrap gap-1">
                        {pokemon.types.map((type) => (
                            <TypeBadge key={type} type={type} />
                        ))}
                    </div>
                </div>
            </Link>

            {showFavorite && (
                <FavoriteButton
                    pokemonId={pokemon.id}
                    label={pokemon.name}
                    className="absolute top-1 right-1"
                />
            )}
            {actions && (
                <div className="absolute top-[3.25rem] right-1">{actions}</div>
            )}
        </article>
    );
}
