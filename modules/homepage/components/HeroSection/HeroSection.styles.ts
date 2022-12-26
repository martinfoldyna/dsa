import { styled } from 'stitches.config';
import {
    Typography,
    Button as UIButton,
    StripesPattern,
    MobileStripes as MobileStripesIcon,
    MobileBackdrop as MobileBackdropSVG,
} from 'modules/ui';
import NextImage from 'next/image';

export const Container = styled('div', {
    padding: '$mobileContentSidePadding',
    margin: '66px auto 0',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',

    '@md': {
        margin: '83px 0 0',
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

export const MobileBackdrop = styled('div', {
    position: 'absolute',
    top: -256,
    background: 'linear-gradient(339.46deg, #FFFFFF 7.67%, #FBFDFF 39%, #EDF3FF 81.11%)',
    zIndex: -1,
    height: 982,
    left: 0,
    right: 0,

    '@md': {
        display: 'none',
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
    left: '50%',
    transform: 'translateX(-50%)',
    height: '100%',

    width: '100vw',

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

const StripesBase = {
    position: 'absolute',
    top: 96,
    right: '-1.5rem',
    transform: 'rotate(-9.28deg)',
    transformOrigin: '100% 100%',
};

export const Stripes = styled(StripesPattern, {
    display: 'none',

    '@md': {
        display: 'block',
        ...StripesBase,

        maxWidth: 608,
        right: -58,
        top: 60,
    },
});

export const MobileStripes = styled(MobileStripesIcon, {
    ...StripesBase,
    height: 135,
    top: 56,

    '@md': {
        display: 'none',
    },
});
