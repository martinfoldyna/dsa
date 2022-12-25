import { styled } from 'stitches.config';

export const SectionTitle = styled('h2', {
    fontSize: '2rem',
    lineHeight: '3.375rem',
    textAlign: 'center',
    fontWeight: 400,
    color: '$text',
    marginBottom: '1rem',

    variants: {
        align: {
            left: {
                textAlign: 'left',
            },
        },
    },
});

export const SectionTitleHighlighted = styled('span', {
    color: '$blue',
});
