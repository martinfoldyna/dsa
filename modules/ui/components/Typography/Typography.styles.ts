import { styled } from 'stitches.config';

export const Typography = styled('p', {
    color: 'inherit',
    margin: 0,

    variants: {
        fontSize: {
            small: {
                fontSize: '0.875rem',
            },
            medium: {
                fontSize: '1rem',
            },
        },
        lineHeight: {
            small: { lineHeight: '1.25rem' },
            medium: { lineHeight: '1.5rem' },
            large: { lineHeight: '1.625rem' },
            xLarge: { lineHeight: '1.75rem' },
        },
    },
});
