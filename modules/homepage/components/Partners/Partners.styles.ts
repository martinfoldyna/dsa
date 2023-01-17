import { styled } from 'stitches.config';
import NextImage from 'next/image';

import { Carousel } from 'modules/ui';

const sliderPaddingLeft = '1.375rem';

export const Container = styled('section', {
    maxWidth: 1083,
    margin: '3.375rem 0 0',
    padding: '$mobileContentSidePadding',

    '@md': {
        margin: '5.6875rem auto 0',
    },
});
export const Title = styled('p', {
    color: '$text',
    paddingBottom: '1.5rem',
    textAlign: 'center',

    '@md': {
        margin: '0 0 2rem',
        paddingBottom: '1rem',
        textAlign: 'left',
        borderBottom: '1px solid $separator',
    },
});
export const SliderItem = styled('div', {
    flex: `0 0 calc(50% - ${sliderPaddingLeft})`,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    margin: `0 calc(${sliderPaddingLeft} / 2)`,

    '@md': {
        flex: `0 0 calc(33% - ${sliderPaddingLeft})`,
    },

    '@lg': {
        flex: 'auto',
        display: 'block',
    },
});
export const Image = styled(NextImage, {
    objectFit: 'contain',

    '&:first-of-type': {
        width: 164,
        height: 64,
    },
});
export const DotsContainer = styled('div', {
    marginTop: '1.875rem',

    '@md': {
        display: 'none',
    },
});
