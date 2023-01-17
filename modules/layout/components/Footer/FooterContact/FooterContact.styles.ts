import { styled } from 'stitches.config';

export const Container = styled('section', {
    '@md': {
        padding: 0,
        display: 'flex',
        justifyContent: 'space-between',
        gap: '0.75rem',
    },
});

export const Icon = styled('span', {
    color: '$blueSecondary',
    marginBottom: '0.5rem',
});

export const ContainerItem = styled('div', {
    color: '$white',
    marginBottom: '1.5rem',

    '@md': {
        marginBottom: 0,
    },
});

export const TelText = styled('span', {
    display: 'block',
    marginBottom: '0.5rem',
    width: '80%',

    '@lg': {
        display: 'initial',
    },
});

export const Link = styled('a', {
    color: 'inherit',
    textDecoration: 'none',

    '@md': {
        whiteSpace: 'pre',
    },
});

export const List = styled('ul', {
    listStyle: 'none',
    paddingLeft: 0,
    margin: '0.5rem 0 0',
    lineHeight: '1.5rem',
});

export const ListItem = styled('li', {});
