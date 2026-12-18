import { useEffect, useState } from 'react';
import { MAX_BASE_STAT, statLabel } from '@/lib/format';

export default function StatBar({
    name,
    value,
    color,
}: {
    name: string;
    value: number;
    /** Bar colour; the page passes the Pokémon's primary type colour. */
    color: string;
}) {
    const percent = Math.min(100, Math.round((value / MAX_BASE_STAT) * 100));

    // Start empty and grow on mount so the bars animate in (no-op for reduced motion).
    const [grown, setGrown] = useState(false);

    useEffect(() => {
        const frame = requestAnimationFrame(() => setGrown(true));

        return () => cancelAnimationFrame(frame);
    }, []);

    return (
        <div className="grid grid-cols-[4.5rem_2.5rem_1fr] items-center gap-3 text-sm">
            <span className="text-muted-foreground">{statLabel(name)}</span>
            <span className="font-semibold tabular-nums">{value}</span>
            <div
                className="h-2.5 overflow-hidden rounded-full bg-muted"
                role="meter"
                aria-label={statLabel(name)}
                aria-valuemin={0}
                aria-valuemax={MAX_BASE_STAT}
                aria-valuenow={value}
            >
                <div
                    className="h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none"
                    style={{
                        width: grown ? `${percent}%` : '0%',
                        backgroundColor: color,
                    }}
                />
            </div>
        </div>
    );
}
