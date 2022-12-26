import type { SVGAttributes } from 'react';

export const MobileBackdrop = (props: SVGAttributes<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 372 726" {...props}>
        <path fill="url(#a)" d="M-2.01-117.494 375-256l-.99 842.295L-3 726l.99-843.494Z" />
        <defs>
            <linearGradient id="a" x1="435.5" x2="-60" y1="563.5" y2="54.5" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fff" />
                <stop offset=".427" stopColor="#FBFDFF" />
                <stop offset="1" stopColor="#EDF3FF" />
            </linearGradient>
        </defs>
    </svg>
);
