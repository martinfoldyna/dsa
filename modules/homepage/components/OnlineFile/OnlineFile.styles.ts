import NextImage from 'next/image';

import { SectionTitle as DefaultSectionTitle, Typography } from 'modules/ui';

import { styled } from 'stitches.config';

export const Card = styled('div', {
    maxWidth: 1256,
    margin: '5rem auto 0',
    background: 'linear-gradient(261.46deg, #FFFFFF 0%, #FBFDFF 13.03%, #F0F5FF 100%)',
    display: 'flex',
    flexDirection: 'column',
    padding: '4rem 0 0',

    '@md': {
        flexDirection: 'row',
        padding: '6.6875rem 0 2.8125rem 0',
        margin: '14.4375rem auto 0',
    },
});

export const SectionTitle = styled(DefaultSectionTitle, {
    textAlign: 'left',
    margin: 0,
    fontSize: '2.5rem',
    lineHeight: 1.125,

    '@md': {
        lineHeight: 1.5,
    },
});

export const ContentContainer = styled('div', {
    padding: '$mobileContentSidePadding',

    '@md': {
        paddingLeft: '6.6875rem',
        maxWidth: 530,
        width: '100%',
    },
});

export const Description = styled(Typography, {
    margin: '1rem 0 2rem',
});

export const ImageContainer = styled('div', {
    position: 'relative',
});

export const Image = styled(NextImage, {
    width: 524,
    height: 366,
    objectFit: 'contain',
});
