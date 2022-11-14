import { styled } from 'stitches.config';
import { QuoteMark } from 'modules/ui';

export const Card = styled('div', {
    margin: '0 0.5rem',
    padding: '0.75rem 1.625rem',
    border: '1px solid $separator',
    boxSizing: 'border-box',

    '@md': {
        margin: '0 1.0625rem',
        padding: '0.75rem 2.125rem 2.125rem 1.625rem ',
    },

    '&:first-of-type': {
        marginLeft: 0,
    },

    '&:last-of-type': {
        marginRight: 0,
    },
});
export const QuoteMarkIcon = styled(QuoteMark, {
    color: '$blueGradient',
    marginLeft: -9,
});
export const Name = styled('h3', {
    fontSize: '1.25rem',
    lineHeight: '1.75rem',
    margin: '0 0 0.5rem',
    color: '$text',
    fontWeight: 400,
});
