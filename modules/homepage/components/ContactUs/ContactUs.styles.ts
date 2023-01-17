import { SectionTitle as DefaultSectionTitle } from 'modules/ui';
import { styled } from 'stitches.config';

export const Container = styled('section', {
    padding: '4rem 1.5rem 6.125rem',
    margin: '4.8125rem 0 0',
    background: 'linear-gradient(261.46deg, #FFFFFF 0%, #FBFDFF 8.97%, #F0F5FF 35.02%)',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column-reverse',

    '@md': {
        display: 'grid',
        gridTemplateColumns: '6fr 4fr',
        gap: '2rem',
    },

    '@media (min-width: 1256px)': {
        margin: '10.75rem auto 9.5rem',
        maxWidth: 1256,
        gap: '6.75rem',
        padding: '4.5rem 5.25rem',
    },
});

export const SectionTitle = styled(DefaultSectionTitle, {
    lineHeight: '2.625rem',
    margin: '0 0 1rem',
});

export const ContentContainer = styled('div', {
    marginBottom: '1.625rem',

    '@md': {
        marginTop: '1.125rem',
    },

    '@lg': {
        marginTop: '3.4375rem',
        marginBottom: 0,
    },
});
