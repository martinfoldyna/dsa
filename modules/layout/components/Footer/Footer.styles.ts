import { styled } from 'stitches.config';

export const Footer = styled('footer', {
    backgroundColor: '$blue',
});

export const Header = styled('header', {
    color: '$white',
    marginBottom: '2rem',
    padding: '$mobileContentSidePadding',

    '@sm': {
        marginBottom: '4rem',
    },
});

export const Title = styled('h2', {
    fontSize: '2rem',
    lineHeight: '3rem',
    margin: '0 0 0.5rem',
    fontWeight: 400,
});

export const Content = styled('div', {
    maxWidth: '$maxContentWidth',
    margin: '0 auto',
    paddingTop: '4rem',

    '@sm': {
        padding: '$mobileContentSidePadding',
        paddingTop: '6.5625rem',
        paddingBottom: '5.0625rem',
    },
});

export const TilesContainer = styled('div', {
    display: 'grid',
    gridTemplateColumns: '1fr',
    height: 484,
    marginTop: '3.5rem',

    '@sm': {
        gridTemplateColumns: '1fr 1fr',
        gap: 9,
        marginTop: '4rem',
        height: 271,
    },
});

export const ImageContainer = styled('div', {
    position: 'relative',
});

export const MapContainer = styled('div', {});
