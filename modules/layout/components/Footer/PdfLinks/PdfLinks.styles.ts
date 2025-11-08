import { styled } from 'stitches.config';

export const Container = styled('div', {
    backgroundColor: '$blue',
    marginTop: '2rem',
    marginBottom: '2rem',
    width: '100%',

    '@sm': {
        marginTop: '3rem',
        marginBottom: 0,
    },
});

export const LinksList = styled('ul', {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',

    '@sm': {
        gap: '1.25rem',
    },
});

export const LinkItem = styled('li', {
    margin: 0,
});

export const Link = styled('a', {
    color: '$white',
    textDecoration: 'none',
    fontSize: '1rem',
    lineHeight: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    transition: 'opacity 0.2s ease',

    '&:hover': {
        opacity: 0.8,
        textDecoration: 'underline',
    },

    '@sm': {
        fontSize: '1.125rem',
        lineHeight: '1.75rem',
    },
});

export const IconWrapper = styled('span', {
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0,
    color: '$white',
});
