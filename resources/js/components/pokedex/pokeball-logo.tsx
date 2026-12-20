import type { SVGProps } from 'react';

export default function PokeballLogo(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 64 64"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Pokéball"
            {...props}
        >
            <circle cx="32" cy="32" r="29" fill="#fff" />
            <path d="M3 32a29 29 0 0 1 58 0H3Z" fill="var(--primary)" />
            <circle
                cx="32"
                cy="32"
                r="29"
                fill="none"
                stroke="#1c1917"
                strokeWidth="4"
            />
            <path d="M3 32h58" stroke="#1c1917" strokeWidth="4" />
            <circle
                cx="32"
                cy="32"
                r="9"
                fill="#fff"
                stroke="#1c1917"
                strokeWidth="4"
            />
            <circle cx="32" cy="32" r="3.5" fill="#e7e5e4" />
        </svg>
    );
}
