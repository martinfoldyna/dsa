import { SVGAttributes } from 'react';

export const Hamburger = (props: SVGAttributes<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path fill="currentColor" d="M0 4h24v2H0zM0 11h24v2H0zM0 18h24v2H0z" />
    </svg>
);
