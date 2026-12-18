import { useCallback, useRef } from 'react';

/**
 * Mark an element visible the first time it scrolls into view, so the `reveal` utility can fade it in.
 * Use as a ref: `<div ref={useReveal()} className="reveal">`. Falls back to visible when
 * IntersectionObserver is missing, so content never stays hidden.
 */
export function useReveal<T extends HTMLElement = HTMLElement>() {
    const observer = useRef<IntersectionObserver | null>(null);

    return useCallback((el: T | null) => {
        observer.current?.disconnect();
        observer.current = null;

        if (!el) {
            return;
        }

        if (typeof IntersectionObserver === 'undefined') {
            el.dataset.visible = 'true';

            return;
        }

        const io = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    el.dataset.visible = 'true';
                    io.disconnect();
                }
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
        );

        observer.current = io;
        io.observe(el);
    }, []);
}
