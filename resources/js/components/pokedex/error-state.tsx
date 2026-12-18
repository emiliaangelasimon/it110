import { Link, router } from '@inertiajs/react';
import { CloudOff, Home, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import PokeballLogo from '@/components/pokedex/pokeball-logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { home } from '@/routes';
import { index as pokedexIndex } from '@/routes/pokedex';

export default function ErrorState({
    title,
    message,
    status,
    retryable = false,
    inline = false,
    onRetry,
}: {
    title: string;
    message: string;
    /** Shown above the title, e.g. the HTTP status. */
    status?: number;
    /** Offer a "Try again" button that reloads the current page. */
    retryable?: boolean;
    /** Compact variant for failures inside a page (a section), not a full-page error. */
    inline?: boolean;
    /** Custom retry (e.g. a partial reload); defaults to reloading the page. */
    onRetry?: () => void;
}) {
    const [retrying, setRetrying] = useState(false);

    function retry() {
        if (onRetry) {
            onRetry();

            return;
        }

        setRetrying(true);
        router.reload({ onFinish: () => setRetrying(false) });
    }

    if (inline) {
        return (
            <div
                className="flex flex-col items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 sm:flex-row sm:items-center"
                role="alert"
            >
                <CloudOff
                    className="size-5 shrink-0 text-destructive"
                    aria-hidden="true"
                />
                <div className="flex-1 text-sm">
                    <p className="font-medium">{title}</p>
                    <p className="text-muted-foreground">{message}</p>
                </div>
                {retryable && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="min-h-11 sm:min-h-8"
                        disabled={retrying}
                        onClick={retry}
                    >
                        <RefreshCw className={cn(retrying && 'animate-spin')} />
                        Try again
                    </Button>
                )}
            </div>
        );
    }

    return (
        <section
            className="relative mx-auto flex max-w-xl flex-col items-center gap-6 px-4 py-20 text-center"
            role="alert"
        >
            <div className="relative">
                <PokeballLogo
                    className="size-24 animate-wobble drop-shadow-lg"
                    aria-hidden="true"
                />
            </div>
            <div className="space-y-2">
                {status ? (
                    <p className="text-sm font-semibold tracking-[0.2em] text-primary uppercase">
                        Error {status}
                    </p>
                ) : null}
                <h1 className="text-3xl font-bold tracking-tight text-balance">
                    {title}
                </h1>
                <p className="text-pretty text-muted-foreground">{message}</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
                {retryable && (
                    <Button
                        size="lg"
                        className="min-h-11"
                        disabled={retrying}
                        onClick={retry}
                    >
                        <RefreshCw className={cn(retrying && 'animate-spin')} />
                        Try again
                    </Button>
                )}
                <Button
                    asChild
                    variant={retryable ? 'outline' : 'default'}
                    size="lg"
                    className="min-h-11"
                >
                    <Link href={pokedexIndex()}>Browse the Pokédex</Link>
                </Button>
                <Button asChild variant="ghost" size="lg" className="min-h-11">
                    <Link href={home()}>
                        <Home /> Home
                    </Link>
                </Button>
            </div>
        </section>
    );
}
