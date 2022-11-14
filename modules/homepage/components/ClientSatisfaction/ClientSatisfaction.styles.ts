import { styled } from 'stitches.config';
import { Button, SectionTitle as DefaultSectionTitle } from 'modules/ui';

export const Section = styled('section', {
    padding: '$mobileContentSidePadding',

    '@md': {
        maxWidth: 1256,
        margin: '14.75rem auto 0',
        position: 'relative',
    },
});

export const SectionTitle = styled(DefaultSectionTitle, {});

export const ContentContainer = styled('div', {
    maxWidth: 1040,
    margin: '0 auto',
});

export const SliderItemsContainer = styled('div', {
    display: 'grid',
    gridAutoFlow: 'column',
    gridAutoColumns: '80%',

    '@md': {
        gridAutoColumns: '33.33%',
    },
});

export const DotsContainer = styled('div', {
    marginTop: '2rem',
});

const CommonButton = styled(Button, {
    display: 'none',

    '@md': {
        display: 'flex',
        paddingLeft: 0,
        paddingRight: 0,
        width: 46,
        height: 46,
        position: 'absolute',
        top: '50%',
    },
});

export const LeftButton = styled(CommonButton, {
    left: 0,
});
export const RightButton = styled(CommonButton, {
    right: 0,
});
