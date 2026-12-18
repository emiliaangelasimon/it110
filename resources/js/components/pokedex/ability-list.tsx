import { Deferred, router, usePage } from '@inertiajs/react';
import ErrorState from '@/components/pokedex/error-state';
import { Skeleton } from '@/components/ui/skeleton';
import { headline } from '@/lib/format';
import type { PokemonAbility } from '@/types';

/**
 * Ability names come with the Pokémon; their descriptions load afterwards
 * (deferred) so a slow or failing lookup never hides the names.
 */
export default function AbilityList({
    abilities,
    effects,
}: {
    abilities: PokemonAbility[];
    effects?: Record<string, string | null>;
}) {
    const page = usePage();
    const failed = (page.rescuedProps ?? []).includes('abilityEffects');

    return (
        <div className="space-y-4">
            <ul className="space-y-4" data-test="abilities">
                {abilities.map((ability) => (
                    <li key={ability.name}>
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold">
                                {headline(ability.name)}
                            </span>
                            {ability.hidden && (
                                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">
                                    Hidden
                                </span>
                            )}
                        </div>
                        <div className="mt-1 min-h-5 text-sm text-muted-foreground">
                            <Deferred
                                data="abilityEffects"
                                fallback={
                                    <Skeleton className="h-4 w-full max-w-sm" />
                                }
                                rescue={<span>Description unavailable.</span>}
                            >
                                {effects?.[ability.name] ??
                                    'No description available.'}
                            </Deferred>
                        </div>
                    </li>
                ))}
            </ul>

            {failed && (
                <ErrorState
                    inline
                    retryable
                    title="Couldn't load ability descriptions"
                    message="The Pokémon service didn't answer in time."
                    onRetry={() => router.reload({ only: ['abilityEffects'] })}
                />
            )}
        </div>
    );
}
