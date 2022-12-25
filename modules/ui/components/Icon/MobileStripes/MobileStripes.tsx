import type { HTMLAttributes } from 'react';

interface MobileStripesProps extends HTMLAttributes<SVGElement> {}

export const MobileStripes = (props: MobileStripesProps) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="363" height="195" fill="none" {...props}>
        <path fill="#DADADA" d="m279.248 84.415 92.58-75.712.655.8-92.58 75.713z" />
        <path fill="#012B7B" d="m213.202 162.384 92.58-75.712.655.8-92.58 75.713z" />
        <path fill="#DADADA" d="m10.39 119.554 92.58-75.713.655.802-92.58 75.712z" />
    </svg>
);
