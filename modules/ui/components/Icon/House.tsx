import type { SVGAttributes } from 'react';

export const House = (props: SVGAttributes<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
        <path
            fill="currentColor"
            d="M19.5 9.3V4h-3v2.6l-4-3.6-10 9h3v8h6v-6h2v6h6v-8h3l-3-2.7Zm-2 8.7h-2v-6h-6v6h-2v-7.81l5-4.5 5 4.5V18Z"
        />
    </svg>
);
