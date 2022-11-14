import type { SVGAttributes } from 'react';

export const Checkmark = (props: SVGAttributes<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" {...props}>
        <path fill="currentColor" d="M6.335 10.312 3.847 7.824 3 8.665 6.335 12l7.159-7.159L12.653 4l-6.318 6.312Z" />
    </svg>
);
