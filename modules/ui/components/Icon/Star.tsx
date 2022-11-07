import type { SVGAttributes } from 'react';

export const Star = (props: SVGAttributes<SVGSVGElement>) => (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path
            opacity=".3"
            d="M16.175 15 15 11.113 13.825 15H10.3l2.837 2.025-1.162 3.763 3.025-2.3 3.025 2.3-1.162-3.763L19.7 15h-3.525Z"
            fill="transparent"
        />
        <path
            d="M27.5 12.5h-9.475L15 2.5l-3.025 10H2.5l7.713 5.512L7.288 27.5 15 21.637l7.712 5.863-2.937-9.488L27.5 12.5Zm-9.475 8.288L15 18.488l-3.025 2.3 1.162-3.763L10.3 15h3.525L15 11.113 16.175 15H19.7l-2.837 2.025 1.162 3.763Z"
            fill="currentColor"
        />
    </svg>
);
