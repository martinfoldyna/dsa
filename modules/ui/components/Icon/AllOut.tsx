import type { SVGAttributes } from 'react';

export const AllOut = (props: SVGAttributes<SVGSVGElement>) => (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M15 21.25a6.25 6.25 0 1 0 0-12.5 6.25 6.25 0 0 0 0 12.5Z" fill="transparent" />
        <path
            d="M5 5v5l5-5H5Zm15 0 5 5V5h-5Zm5 20v-5l-5 5h5ZM5 25h5l-5-5v5Zm18.75-10A8.744 8.744 0 0 0 15 6.25 8.744 8.744 0 0 0 6.25 15 8.744 8.744 0 0 0 15 23.75 8.744 8.744 0 0 0 23.75 15ZM15 21.25c-3.45 0-6.25-2.8-6.25-6.25s2.8-6.25 6.25-6.25 6.25 2.8 6.25 6.25-2.8 6.25-6.25 6.25Z"
            fill="currentColor"
        />
    </svg>
);
