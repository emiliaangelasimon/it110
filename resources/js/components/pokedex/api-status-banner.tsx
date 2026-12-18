import { router } from '@inertiajs/react';
import { DatabaseZap, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function ApiStatusBanner() {
    const [retrying, setRetrying] = useState(false);

    function retry() {
        setRetrying(true);
        router.reload({
            headers: { 'X-Pokedex-Retry': '1' },
            onFinish: () => setRetrying(false),
        });
    }

    return (
        <div
            className="border-b border-amber-300/60 bg-amber-50 text-amber-950 dark:border-amber-400/20 dark:bg-amber-950/40 dark:text-amber-100"
            role="status"
            data-test="api-status-banner"
        >
            <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2 text-sm">
                <DatabaseZap className="size-4 shrink-0" aria-hidden="true" />
                <p className="min-w-0 flex-1">
                    <span className="font-semibold">Showing saved data.</span>{' '}
                    The Pokémon service is unreachable right now, so some
                    details may be out of date.
                </p>
                <Button
                    variant="ghost"
                    size="sm"
                    className="min-h-11 text-amber-950 hover:bg-amber-200/60 sm:min-h-8 dark:text-amber-100 dark:hover:bg-amber-400/10"
                    disabled={retrying}
                    onClick={retry}
                >
                    <RefreshCw className={cn(retrying && 'animate-spin')} />
                    Retry
                </Button>
            </div>
        </div>
    );
}
