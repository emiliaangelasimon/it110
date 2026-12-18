import type { CSSProperties, ReactNode } from 'react';
import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/utils';

/** Fades its children in the first time they scroll into view (see the `reveal` utility). */
export default function Reveal({
    as: Tag = 'div',
    delay = 0,
    className,
    children,
}: {
    as?: 'div' | 'article';
    /** Stagger, in milliseconds. */
    delay?: number;
    className?: string;
    children: ReactNode;
}) {
    const ref = useReveal<HTMLElement>();

    return (
        <Tag
            ref={ref as never}
            className={cn('reveal', className)}
            style={
                delay
                    ? ({ '--delay': `${delay}ms` } as CSSProperties)
                    : undefined
            }
        >
            {children}
        </Tag>
    );
}
