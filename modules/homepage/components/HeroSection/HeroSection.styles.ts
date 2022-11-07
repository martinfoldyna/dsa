import { styled } from 'stitches.config';

export const Container = styled('div', {
    padding: '$mobileContentSidePadding',
    margin: '0 auto',
    textAlign: 'center',

    '@md': {
        margin: 0,
        padding: 0,
        textAlign: 'left',
        minHeight: 695,
    },
});

export const ContentContainer = styled('div', {
    '@md': {
        margin: '0 auto',
        maxWidth: 1120,
    },
});

export const Title = styled('h1', {
    fontWeight: 400,
    marginTop: '1.875rem',
    fontSize: '2rem',
    lineHeight: '2.625rem',

    '@md': {
        marginTop: 123,
        fontSize: '2.5rem',
        maxWidth: 524,
        width: '100%',
        marginBottom: '1.5rem',
        lineHeight: '3.375rem',
    },
});

export const AccentTitle = styled('span', {
    color: '$blue',
});
