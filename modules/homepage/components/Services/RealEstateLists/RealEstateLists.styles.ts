import { styled } from 'stitches.config';
import { Typography } from 'modules/ui';

export const Container = styled('div', {
    display: 'grid',
    maxWidth: 1088,
    padding: '$mobileContentSidePadding',
    gap: '2rem',
    margin: '4.0625rem 0 0',

    '@md': {
        gridTemplateColumns: '1fr 1fr',
        margin: '6.75rem auto 0',
        gap: '2.5rem',
    },
});

export const TitleContainer = styled('div', {
    display: 'flex',
    marginBottom: '2rem',
    flexDirection: 'column',
    alignItems: 'flex-start',

    '@md': {
        marginBottom: '2.6875rem',
        flexDirection: 'row',
    },
});

export const SectionTitle = styled(Typography, {
    fontSize: '1.5rem',

    '@md': {
        lineHeight: '1.875rem',
        fontSize: '1.25rem',
    },
});

export const TitlePill = styled('span', {
    fontSize: '1rem',
    padding: '0 0.875rem',
    background: '$lightTealGradient',
    display: 'inline-block',
    lineHeight: '1.875rem',
    marginTop: '0.5rem',

    '@md': {
        marginTop: 0,
        marginLeft: '0.5rem',
        fontSize: '0.875rem',
    },

    '@lg': {
        marginTop: 0,
        marginLeft: '1.75rem',
        fontSize: '1rem',
    },
});

export const LinkContainer = styled('div', {
    display: 'flex',
    justifyContent: 'flex-start',
    marginTop: '1.125rem',
});
