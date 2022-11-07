import { styled } from 'stitches.config';

export const Container = styled('div', {
    display: 'flex',
    justifyContent: 'center',
});

export const Dot = styled('button', {
    height: 2,
    marginRight: '0.375rem',
    width: 28,
    border: 'none',

    '&::last-of-type': {
        marginRight: 0,
    },

    variants: {
        state: {
            selected: {
                backgroundColor: '$blue',
            },
            default: {
                backgroundColor: '$separator',
            },
        },
    },
});
