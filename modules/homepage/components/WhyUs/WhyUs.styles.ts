import { styled } from 'stitches.config';
import { SliderItemsContainer as DefaultSliderItemsContainer } from 'modules/ui/components/Carousel/Carousel.styles';
import { SectionTitle as DefaultSectionTitle } from 'modules/ui';

export const SectionTitle = styled(DefaultSectionTitle, {
    marginTop: 0,
    marginBottom: '1rem',
    padding: '$mobileContentSidePadding',
    fontSize: '1.5rem',

    '@md': {
        marginBottom: '2.6875rem',
    },
});

export const Section = styled('section', {
    maxWidth: 1075,
    width: '100%',
    boxSizing: 'border-box',
    margin: '1.25rem auto 4.625rem',

    '@md': {
        margin: '4.5625rem auto 8.375rem',
    },
});

export const SliderItem = styled('div', {
    position: 'relative',
    flex: '0 0 256px',
    marginLeft: 8.5,
    marginRight: 8.5,

    '@md': {
        flex: 'none',
        marginLeft: 0,
        marginRight: 0,
    },

    '&::last-of-type': {},
});

export const SliderItemsContainer = styled(DefaultSliderItemsContainer, {
    '@md': {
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
