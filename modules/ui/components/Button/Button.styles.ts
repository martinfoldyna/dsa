import { styled } from 'stitches.config';

export const Button = styled('button', {
    border: 'none',
    padding: '0.75rem 1.625rem',
    fontFamily: '$primary',
    lineHeight: '1.5rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',

    variants: {
        type: {
            primary: {
                color: '$white',
                backgroundColor: '$blue',
            },
            secondary: {
                color: '$blue',
                backgroundColor: '$fadedBlue',
            },
            outline: {
                color: '$blue',
                backgroundColor: 'transparent',
                fontSize: '0.875rem',
                lineHeight: '1.3125rem',
                border: '2px solid $fadedBlueBorder',
                padding: '0.5rem 1.125rem',
            },
        },
    },
});

export const IconContainer = styled('span', {
    display: 'flex',
    marginLeft: '0.5rem',
});
