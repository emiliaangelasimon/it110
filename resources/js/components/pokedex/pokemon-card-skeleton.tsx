import { Skeleton } from '@/components/ui/skeleton';

export default function PokemonCardSkeleton() {
    return (
        <div
            className="overflow-hidden rounded-2xl border bg-card shadow-sm"
            aria-hidden="true"
            data-test="pokemon-card-skeleton"
        >
            <Skeleton className="aspect-square w-full shimmer rounded-none" />
            <div className="space-y-2 p-3">
                <Skeleton className="h-5 w-3/4 shimmer" />
                <div className="flex gap-1">
                    <Skeleton className="h-4 w-12 shimmer rounded-full" />
                    <Skeleton className="h-4 w-12 shimmer rounded-full" />
                </div>
            </div>
        </div>
    );
}
