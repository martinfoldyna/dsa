import { styled } from 'stitches.config';

export const Container = styled('div', {
    position: 'relative',
    // marginBottom: 20,
    height: 364,
    width: 406,

    '@md': {
        // marginBottom: 33,
        height: 484,
        width: 540,
    },
});

export const Backdrop = styled('div', {
    position: 'absolute',
    bottom: 14,
    height: 272,
    width: 406,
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
