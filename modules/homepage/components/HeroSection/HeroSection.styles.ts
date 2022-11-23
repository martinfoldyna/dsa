import { styled } from 'stitches.config';
import { Typography, Button as UIButton } from 'modules/ui';

export const Container = styled('div', {
    padding: '$mobileContentSidePadding',
    margin: '0 auto',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',

    '@md': {
        margin: 0,
        textAlign: 'left',
        minHeight: 695,

        '&:before': {
            position: 'absolute',
            content: '""',
            left: 0,
            right: 0,
            top: -108,
            zIndex: -1,
            height: '100%',
            transform: 'skewY(-0.172rad)',
            background: 'linear-gradient(261.28deg, #FFFFFF 22.99%, #FBFDFF 56.07%, #EDF3FF 100%)',
        },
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
    paddingTop: '1.875rem',
    fontSize: '2rem',
    lineHeight: '2.625rem',
    margin: 0,

    '@md': {
        paddingTop: 123,
        fontSize: '2.5rem',
        maxWidth: 524,
        width: '100%',
        lineHeight: '3.375rem',
    },
});

export const AccentTitle = styled('span', {
    color: '$blue',
});

export const Text = styled(Typography, {
    color: '$heroSubTitleText',
    maxWidth: 315,
    fontSize: '1rem',
    lineHeight: '1.5rem',
    margin: '1rem 0 2rem',

    '@md': {
        fontSize: '1.25rem',
        lineHeight: '1.875rem',
    },
});

export const Button = styled(UIButton, {
    margin: '0 auto',

    '@md': {
        margin: 0,
    },
});
