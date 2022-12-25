import type { SVGAttributes } from 'react';

interface StripesPatternProps extends SVGAttributes<SVGSVGElement> {
    withViewBox?: boolean;
}

export const StripesPattern = ({ withViewBox, ...rest }: StripesPatternProps) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="734"
        height="393"
        fill="none"
        viewBox={withViewBox ? '0 0 734 393' : undefined}
        {...rest}
    >
        <path fill="#DADADA" d="M514.376 185.913 693.504 40.056l1.262 1.55L515.64 187.465z" />
        <path fill="#012B7B" d="m386.49 336.24 179.128-145.857 1.262 1.55-179.127 145.858z" />
        <path fill="#DADADA" d="M18.376 224.913 197.504 79.056l1.262 1.55L19.64 226.465z" />
    </svg>
);
