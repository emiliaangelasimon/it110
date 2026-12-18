import { Link, usePage } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Paginated } from '@/types';

const cell =
    'inline-flex h-11 min-w-11 items-center justify-center rounded-lg border px-3 text-sm font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/60';

/** 1 … 4 5 [6] 7 8 … 42, with the gaps marked as null. */
function pageItems(now: number, last: number): (number | null)[] {
    const wanted = new Set([1, last, now - 1, now, now + 1]);
    const pages = [...wanted]
        .filter((n) => n >= 1 && n <= last)
        .sort((a, b) => a - b);
    const out: (number | null)[] = [];

    pages.forEach((n, i) => {
        if (i > 0 && n - pages[i - 1] > 1) {
            out.push(null);
        }

        out.push(n);
    });

    return out;
}

export default function Pagination({
    page,
    only,
    className,
}: {
    page: Paginated<unknown>;
    /** Props to refresh when changing page (leave out to reload everything). */
    only?: string[];
    className?: string;
}) {
    const current = usePage();

    if (page.last_page <= 1) {
        return null;
    }

    /** Same URL as now (so search and type filters survive) with `page` swapped. */
    function hrefFor(target: number): string {
        const [path, query = ''] = current.url.split('?');
        const params = new URLSearchParams(query);

        if (target <= 1) {
            params.delete('page');
        } else {
            params.set('page', String(target));
        }

        const qs = params.toString();

        return qs ? `${path}?${qs}` : path;
    }

    const items = pageItems(page.current_page, page.last_page);

    return (
        <nav
            aria-label="Pagination"
            className={cn('flex flex-col items-center gap-3', className)}
            data-test="pagination"
        >
            <ul className="flex items-center gap-1.5">
                <li>
                    {page.current_page > 1 ? (
                        <Link
                            href={hrefFor(page.current_page - 1)}
                            only={only}
                            className={cn(
                                cell,
                                'gap-1 bg-background hover:bg-accent',
                            )}
                            rel="prev"
                        >
                            <ChevronLeft
                                className="size-4"
                                aria-hidden="true"
                            />
                            <span className="hidden sm:inline">Previous</span>
                            <span className="sr-only sm:hidden">
                                Previous page
                            </span>
                        </Link>
                    ) : (
                        <span
                            className={cn(cell, 'gap-1 opacity-40')}
                            aria-disabled="true"
                        >
                            <ChevronLeft
                                className="size-4"
                                aria-hidden="true"
                            />
                            <span className="hidden sm:inline">Previous</span>
                        </span>
                    )}
                </li>

                {/* Phones get "Page 3 of 43"; numbered links need room. */}
                <li className="px-3 text-sm text-muted-foreground sm:hidden">
                    Page {page.current_page} of {page.last_page}
                </li>

                {items.map((item, i) => (
                    <li key={`${i}-${item}`} className="hidden sm:block">
                        {item === null ? (
                            <span
                                className="px-1 text-muted-foreground"
                                aria-hidden="true"
                            >
                                …
                            </span>
                        ) : item === page.current_page ? (
                            <span
                                className={cn(
                                    cell,
                                    'border-primary bg-primary text-primary-foreground',
                                )}
                                aria-current="page"
                            >
                                {item}
                            </span>
                        ) : (
                            <Link
                                href={hrefFor(item)}
                                only={only}
                                className={cn(
                                    cell,
                                    'bg-background hover:bg-accent',
                                )}
                                aria-label={`Page ${item}`}
                            >
                                {item}
                            </Link>
                        )}
                    </li>
                ))}

                <li>
                    {page.current_page < page.last_page ? (
                        <Link
                            href={hrefFor(page.current_page + 1)}
                            only={only}
                            className={cn(
                                cell,
                                'gap-1 bg-background hover:bg-accent',
                            )}
                            rel="next"
                        >
                            <span className="hidden sm:inline">Next</span>
                            <span className="sr-only sm:hidden">Next page</span>
                            <ChevronRight
                                className="size-4"
                                aria-hidden="true"
                            />
                        </Link>
                    ) : (
                        <span
                            className={cn(cell, 'gap-1 opacity-40')}
                            aria-disabled="true"
                        >
                            <span className="hidden sm:inline">Next</span>
                            <ChevronRight
                                className="size-4"
                                aria-hidden="true"
                            />
                        </span>
                    )}
                </li>
            </ul>
        </nav>
    );
}
