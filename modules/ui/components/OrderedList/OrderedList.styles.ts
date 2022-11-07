import { styled } from 'stitches.config';

export const List = styled('ol', {
    counterReset: 'item',
    margin: 0,
    paddingLeft: 0,
});

export const ListItem = styled('li', {
    display: 'block',
    marginBottom: '1.125rem',
    paddingBottom: '1.125rem',
    borderBottom: '1px solid $separator',
    fontSize: '1rem',
    lineHeight: '1.375rem',
    paddingLeft: 'calc(1rem + 24px)',

    '&::before': {
        width: 24,
        height: 24,
        borderRadius: '50%',

        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',

        content: 'counter(item)',
        counterIncrement: 'item',
        marginRight: '1rem',
        marginLeft: 'calc(-1rem - 24px)',

        color: '$white',
        backgroundColor: '$blue',
    },
});
