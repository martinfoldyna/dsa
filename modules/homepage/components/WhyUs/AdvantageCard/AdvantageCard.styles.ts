import { styled } from 'stitches.config';

export const Card = styled('div', {
    padding: '1.625rem 0 1.5rem',
    border: '1px solid $separator',
    textAlign: 'center',
    height: 285,
    boxSizing: 'border-box',

    '@md': {
        height: 311,
        padding: '2.75rem 0 2.125rem',
    },
});

export const IconContainer = styled('div', {
    width: 58,
    height: 58,
    margin: '0 auto',

    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',

    transform: 'skewY(-0.085841rad)',
    backgroundColor: '$fadedBlueBackground',
});

export const IconContent = styled('div', {
    transform: 'skewY(0.085841rad)',
    color: '$blue',
});

export const Title = styled('h3', {
    fontSize: '1.25rem',
    marginBottom: '0.5rem',
    fontWeight: 400,
    lineHeight: '1.875rem',

    '@md': {
        lineHeight: '2.5rem',
    },
});

export const Description = styled('p', {
    margin: '0 1rem',
    lineHeight: '1.625rem',
});
