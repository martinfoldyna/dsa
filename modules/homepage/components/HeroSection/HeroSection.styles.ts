import { styled } from 'stitches.config';
import { Typography, Button as UIButton, StripesPattern } from 'modules/ui';
import NextImage from 'next/image';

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
            zIndex: -1,
            height: '100%',
            transform: 'skewY(-0.172rad)',
            transformOrigin: '0% 100%',
            background: 'linear-gradient(261.28deg, #FFFFFF 22.99%, #FBFDFF 56.07%, #EDF3FF 100%)',
        },
    },
});

export const ContentContainer = styled('div', {
    '@md': {
        margin: '0 auto',
        maxWidth: 1120,
        display: 'flex',
    },
});

export const TextContainer = styled('div', {});
export const ImageContainer = styled('div', {
    position: 'relative',
    left: '-1.5rem',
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
    margin: '1rem auto 2rem',

    '@md': {
        fontSize: '1.25rem',
        marginLeft: 0,
        lineHeight: '1.875rem',
    },
});

export const Button = styled(UIButton, {
    margin: '0 auto',

    '@md': {
        margin: 0,
    },
});

export const Image = styled(NextImage, {
    position: 'relative',
    // width: '123%',
    // objectFit: 'contain',
    left: '50%',
    transform: 'translateX(-50%)',
    height: '100%',
    maxWidth: 460,
    maxHeight: 400,
    objectFit: 'cover',
    objectPosition: 'center',

    '@md': {
        maxWidth: 690,
        maxHeight: 645,
        width: '100%',
        left: 'auto',
        transform: 'none',
        objectFit: 'contain',
    },
});

export const Stripes = styled(StripesPattern, {
    position: 'absolute',
    width: '100%',
    transform: 'rotate(-9.28deg)',
    transformOrigin: '0% 100%',

    '@md': {
        maxWidth: 608,
        right: -58,
        top: 156,
    },
});
