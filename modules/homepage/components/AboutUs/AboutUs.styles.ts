import { styled } from 'stitches.config';
import { SectionTitle, Typography } from 'modules/ui';

export const Container = styled('section', {
    display: 'flex',
    flexDirection: 'column',
    padding: '$mobileContentSidePadding',
    margin: '2.875rem 0 0',

    '@lg': {
        justifyContent: 'space-between',
        flexDirection: 'row',
        margin: '13.5625rem auto 0',
        maxWidth: 1050,
    },
});

export const Content = styled('div', {
    '@md': {
        paddingLeft: 5,
    },
});

export const Title = styled(SectionTitle, {
    margin: 0,

    '@md': {
        textAlign: 'left',
    },
});

export const Description = styled(Typography, {
    maxWidth: 545,
    textAlign: 'center',
    marginTop: '1rem',
    marginBottom: '2rem',

    '@md': {
        textAlign: 'left',
        marginTop: '1.8125rem',
        marginBottom: 0,
    },
});

export const CardsContainer = styled('div', {
    display: 'grid',
    gap: '0.6875rem',
    gridTemplateColumns: '1fr',

    '@md': {
        marginTop: '0.6875rem',
        gridTemplateColumns: '1fr 1fr',
    },

    '@lg': {
        marginTop: 0,
        gridTemplateColumns: '1fr',
    },
});
