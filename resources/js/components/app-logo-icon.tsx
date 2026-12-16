import type { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg {...props} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="18" fill="#EE1515" />
            <path d="M2 20a18 18 0 0 0 36 0H2Z" fill="#FFFFFF" />
            <path d="M2 20h36" stroke="#222224" strokeWidth="4" />
            <circle
                cx="20"
                cy="20"
                r="7"
                fill="#FFFFFF"
                stroke="#222224"
                strokeWidth="4"
            />
            <circle cx="20" cy="20" r="3" fill="#FFDE00" />
        </svg>
    );
}
