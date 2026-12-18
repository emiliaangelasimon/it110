import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function SearchBar({
    value,
    onChange,
    placeholder = 'Name or number',
    className,
}: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
}) {
    return (
        <div className={cn('relative', className)}>
            <Search
                className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
            />
            <Input
                value={value}
                type="search"
                inputMode="search"
                enterKeyHint="search"
                autoComplete="off"
                spellCheck={false}
                maxLength={50}
                aria-label="Search Pokémon by name or number"
                placeholder={placeholder}
                className="h-12 rounded-xl bg-background pr-12 pl-12 text-base shadow-sm [&::-webkit-search-cancel-button]:hidden"
                data-test="search-input"
                onChange={(event) => onChange(event.target.value)}
            />
            {value && (
                <button
                    type="button"
                    className="absolute top-1/2 right-0.5 flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60"
                    aria-label="Clear search"
                    data-test="search-clear"
                    onClick={() => onChange('')}
                >
                    <X className="size-5" aria-hidden="true" />
                </button>
            )}
        </div>
    );
}
