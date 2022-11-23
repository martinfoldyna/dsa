import { styled } from 'stitches.config';
import NextImage from 'next/image';

export const ImageContainer = styled('div', {
    height: 364,
    width: '100%',
    paddingBottom: 16,
    overflow: 'hidden',

    '@md': {
        height: 484,
        width: 540,
        overflow: 'visible',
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

    '@md': {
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
