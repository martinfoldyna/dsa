import { styled } from 'stitches.config';
import { Typography } from '../../Typography';

export const Close = styled('button', {
    position: 'absolute',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '50%',
    border: '1px solid $dialogBorder',
    backgroundColor: '$white',
    color: '$blue',
    width: 28,
    height: 28,

    padding: '0 0.375rem',

    right: 20,
    top: 18,

    '@md': {
        top: -13,
        right: -13,
    },
});

export const Title = styled('h1', {
    fontSize: '1.5rem',
    fontWeight: '400',
    lineHeight: '2rem',
    maxWidth: 330,
    margin: '0 auto',
    color: '$text',
});
export const Text = styled(Typography, {
    margin: '1rem 0 0',
    color: '$text',
});
export const ContentContainer = styled('div', {
    maxWidth: 230,

    '@md': {
        maxWidth: '100%',
    },
});
export const ButtonsContainer = styled('div', {
    display: 'grid',
    gap: 13,

    maxWidth: 210,
    margin: '2.5rem auto 0',

    '@md': {
        gridTemplateColumns: '1fr 1fr',
        maxWidth: 425,
    },
});
