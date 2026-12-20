import { cn } from '@/lib/utils';

export default function SectionHeading({
    title,
    eyebrow,
    description,
    as: Heading = 'h2',
    headingId,
    align = 'left',
    className,
}: {
    title: string;
    eyebrow?: string;
    description?: string;
    /** Heading level to render, so pages keep a sensible outline. */
    as?: 'h1' | 'h2' | 'h3';
    /** `id` for the heading element, so a section can point `aria-labelledby` at it. */
    headingId?: string;
    align?: 'left' | 'center';
    className?: string;
}) {
    return (
        <div
            className={cn(
                'flex flex-col gap-2',
                align === 'center' ? 'items-center text-center' : 'items-start',
                className,
            )}
        >
            {eyebrow && (
                <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                    {eyebrow}
                </p>
            )}
            <Heading
                id={headingId}
                className="text-2xl font-bold tracking-tight text-balance sm:text-3xl"
            >
                {title}
            </Heading>
            {description && (
                <p className="max-w-2xl text-base text-pretty text-muted-foreground">
                    {description}
                </p>
            )}
        </div>
    );
}
