import { styled } from 'stitches.config';
import { Typography, OrderedList } from 'modules/ui';

export const Container = styled('div', {
    maxWidth: 1040,
    margin: '5.625rem auto 0',
    padding: '$mobileContentSidePadding',

    '@md': {
        padding: 0,
    },
});

export const SectionTitle = styled(Typography, {
    fontSize: '1.5rem',

    '@md': {
        lineHeight: '1.875rem',
        fontSize: '1.25rem',
    },
});

export const List = styled(OrderedList.List, {
    marginTop: '1.5rem',

    '@md': {
        marginTop: '2rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gridTemplateRows: 'repeat(3, 1fr)',
        gridAutoFlow: 'column',
        columnGap: 40,
    },
});
