import type { SVGAttributes } from 'react';

export const BarChart = (props: SVGAttributes<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
        <path
            stroke="#012B7B"
            strokeLinecap="square"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 4.5V20h16M12.5 16V9M17 16V6M8 16v-2"
        />
    </svg>
);
