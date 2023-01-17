import { styled } from 'stitches.config';
import {
    SliderItemsContainer as DefaultSliderItemsContainer,
    Container as DefaultContainer,
} from 'modules/ui/components/Carousel/Carousel.styles';
import { SectionTitle as DefaultSectionTitle } from 'modules/ui';

export const SectionTitle = styled(DefaultSectionTitle, {
    marginTop: 0,
    marginBottom: '1rem',
    padding: '$mobileContentSidePadding',
    fontSize: '2rem',
});

export const Section = styled('section', {
    maxWidth: 1075,
    width: '100%',
    boxSizing: 'border-box',
    margin: '2.5rem auto 6rem',

    '@md': {
        margin: '4.5625rem auto 10rem',
    },
});

export const Container = styled(DefaultContainer, {
    '@md': {
        padding: '$mobileContentSidePadding',
    },
});

export const SliderItem = styled('div', {
    position: 'relative',
    flex: '0 0 256px',
    marginLeft: 8.5,
    marginRight: 8.5,

    '@md': {
        flex: '0 0 33.33%',
    },

    '@lg': {
        flex: 'none',
        marginLeft: 0,
        marginRight: 0,
    },
});

export const SliderItemsContainer = styled(DefaultSliderItemsContainer, {
    '@md': {
        display: 'grid',
        gap: '0.625rem',
        gridAutoFlow: 'column',
        gridAutoColumns: 'calc(100% / 3)',
    },

    '@lg': {
        display: 'inline-grid',
        gap: 17,
        gridTemplateColumns: 'repeat(4, 1fr)',
    },
});

export const DotsContainer = styled('div', {
    width: 131,
    margin: '1.75rem auto 0',

    '@md': {
        display: 'none',
    },
});
