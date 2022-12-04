import { styled } from 'stitches.config';
import NextImage from 'next/image';

export const ImageContainer = styled('div', {
    '@lg': {
        height: 484,
        width: 540,
    },
});

export const MobileImage = styled(NextImage, {
    height: 377,
    width: '100%',
    overflow: 'hidden',
    objectFit: 'contain',

    '@lg': {
        display: 'none',
    },
});

export const DesktopImage = styled(NextImage, {
    display: 'none',

    '@lg': {
        display: 'block',
    },
});

export const Container = styled('div', {
    position: 'relative',
    height: '100%',
    width: '100%',
});

export const Image = styled(NextImage, {
    objectFit: 'cover',
});

export const Backdrop = styled('div', {
    position: 'absolute',
    bottom: 14,
    height: 272,
    width: '100%',
    left: 14,
    background: '$lightBlueGradient',
    zIndex: -1,
    transform: 'skewY(-0.169439rad)',

    '@lg': {
        height: 392,
        width: 540,
    },

    variants: {
        position: {
            tl: {},
            tr: {},
            bl: {
                '@md': {
                    left: -41,
                },
            },
            br: {},
        },
    },
});
