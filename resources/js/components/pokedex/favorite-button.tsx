import { router, usePage } from '@inertiajs/react';
import { Heart } from 'lucide-react';
import { useRef, useState } from 'react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { login } from '@/routes';
import { destroy, store } from '@/routes/favorites';

export default function FavoriteButton({
    pokemonId,
    label = 'this Pokémon',
    variant = 'overlay',
    only,
    showLabel = false,
    className,
}: {
    pokemonId: number;
    /** The Pokémon's name, for the button's accessible label. */
    label?: string;
    /** `overlay` floats on card artwork; `solid` sits on the page background. */
    variant?: 'overlay' | 'solid';
    /** Limit the reload after toggling to these props (the detail page does this). */
    only?: string[];
    /** Show "Add to favorites" / "Favorited" next to the heart (pill button). */
    showLabel?: boolean;
    className?: string;
}) {
    const page = usePage();

    // Shown immediately on click; cleared once the server answers so the real state takes over.
    const [optimistic, setOptimistic] = useState<boolean | null>(null);
    const [popKey, setPopKey] = useState(0);
    // A second click while one is in flight would race the first; the ref closes the gap
    // between a click and the re-render that would otherwise reveal it.
    const inFlight = useRef(false);

    const isFavorite = optimistic ?? page.props.favoriteIds.includes(pokemonId);

    function toggle() {
        if (!page.props.auth.user) {
            router.visit(login());

            return;
        }

        if (inFlight.current) {
            return;
        }

        inFlight.current = true;

        const next = !isFavorite;
        setOptimistic(next);

        if (next) {
            setPopKey((key) => key + 1);
        }

        const options = {
            preserveScroll: true,
            preserveState: true,
            ...(only ? { only } : {}),
            onError: () => toast.error('Could not update your favorites.'),
            onFinish: () => {
                inFlight.current = false;
                setOptimistic(null);
            },
        };

        if (next) {
            router.post(store.url(), { pokemon_id: pokemonId }, options);
        } else {
            router.delete(destroy.url(pokemonId), options);
        }
    }

    return (
        <button
            type="button"
            aria-pressed={isFavorite}
            aria-label={
                isFavorite
                    ? `Remove ${label} from favorites`
                    : `Add ${label} to favorites`
            }
            className={cn(
                'group/fav inline-flex items-center justify-center rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60',
                showLabel
                    ? 'h-11 gap-1 border bg-background pr-4 pl-1 shadow-xs hover:bg-accent'
                    : 'size-11',
                className,
            )}
            data-test="favorite-button"
            onClick={toggle}
        >
            <span
                className={cn(
                    'flex size-9 shrink-0 items-center justify-center rounded-full transition-colors',
                    showLabel
                        ? 'text-muted-foreground'
                        : variant === 'overlay'
                          ? 'bg-white/85 text-neutral-700 shadow-sm backdrop-blur-sm group-hover/fav:bg-white dark:bg-black/45 dark:text-neutral-100 dark:group-hover/fav:bg-black/65'
                          : 'border bg-background text-muted-foreground shadow-xs group-hover/fav:bg-accent',
                )}
            >
                <Heart
                    key={popKey}
                    className={cn(
                        'size-5 transition-colors',
                        isFavorite
                            ? 'animate-heart-pop fill-primary text-primary'
                            : 'group-hover/fav:text-primary',
                    )}
                    aria-hidden="true"
                />
            </span>
            {showLabel && (
                <span className="text-sm font-medium">
                    {isFavorite ? 'Favorited' : 'Add to favorites'}
                </span>
            )}
        </button>
    );
}
