import { typeStyle } from '@/lib/pokemon-types';
import { cn } from '@/lib/utils';

const chip =
    'inline-flex items-center gap-2 rounded-full border px-3.5 text-sm font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/60';

export default function TypeFilter({
    value,
    onChange,
    types,
    size = 'md',
    className,
}: {
    value: string | null;
    onChange: (value: string | null) => void;
    types: string[];
    /** `lg` gives touch-sized chips (the mobile filter sheet). */
    size?: 'md' | 'lg';
    className?: string;
}) {
    return (
        <div
            role="group"
            aria-label="Filter by type"
            className={cn('flex flex-wrap gap-2', className)}
            data-test="type-filter"
        >
            <button
                type="button"
                aria-pressed={value === null}
                className={cn(
                    chip,
                    size === 'lg' ? 'h-11' : 'h-9',
                    value === null
                        ? 'border-transparent bg-foreground text-background'
                        : 'bg-background hover:bg-accent',
                )}
                onClick={() => onChange(null)}
            >
                All types
            </button>
            {types.map((type) => {
                const style = typeStyle(type);
                const selected = value === type;

                return (
                    <button
                        key={type}
                        type="button"
                        aria-pressed={selected}
                        className={cn(
                            chip,
                            size === 'lg' ? 'h-11' : 'h-9',
                            selected
                                ? 'border-transparent shadow-sm'
                                : 'bg-background hover:bg-accent',
                        )}
                        style={
                            selected
                                ? {
                                      backgroundColor: style.bg,
                                      color: style.text,
                                  }
                                : undefined
                        }
                        data-test={`type-chip-${type}`}
                        onClick={() => onChange(selected ? null : type)}
                    >
                        <span
                            className="size-2.5 rounded-full ring-1 ring-black/10"
                            style={{ backgroundColor: style.bg }}
                            aria-hidden="true"
                        />
                        {style.label}
                    </button>
                );
            })}
        </div>
    );
}
