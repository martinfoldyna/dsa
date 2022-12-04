import { styled } from 'stitches.config';
import { Typography, SectionTitle as DefaultSectionTitle, StripesPattern as StripesPatternSVG } from 'modules/ui';

export const Container = styled('div', {
    maxWidth: 1088,
    padding: '$mobileContentSidePadding',
    margin: '4.5rem auto 0',

    '@md': {
        marginTop: '3.875rem',
    },
});

export const ContentTemplate = styled('div', {
    display: 'flex',
    flexDirection: 'column',

    '@md': {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
});

export const SectionTitle = styled(DefaultSectionTitle, {
    textAlign: 'left',
    fontSize: '2rem',
    lineHeight: '2.625rem',
    marginTop: 0,
    marginBottom: '1.5rem',
});

export const Description = styled(Typography, {
    marginBottom: '2rem',
    maxWidth: 295,
});

export const ButtonsContainer = styled('div', {
    display: 'grid',
    gap: '1rem',
    gridTemplateRows: 'repeat(2, 1fr)',

    '@md': {
        gridTemplateColumns: 262,
    },
});

export const ImageContainer = styled('div', {
    position: 'relative',
    display: 'flex',
    alignItems: 'flex-start',
    marginTop: '1.25rem',

    marginRight: '-1.5rem',

    '@md': {
        marginRight: 0,
        marginTop: 0,
    },
});

export const TextContent = styled('div', {
    '@md': {
        marginTop: '5.875rem',
    },
});

export const StripesPattern = styled(StripesPatternSVG, {
    position: 'absolute',
    left: '-80px',
    bottom: 0,
    overflow: 'hidden',
    maxWidth: '120%',
    transform: 'rotate(-9.15deg)',

    '@md': {
        maxWidth: '100vw',
    },
});

export const ButtonLabel = styled('span', {
    display: 'block',
    fontSize: '0.875rem',
    lineHeight: '1.625rem',
    marginBottom: '0.375rem',
});
