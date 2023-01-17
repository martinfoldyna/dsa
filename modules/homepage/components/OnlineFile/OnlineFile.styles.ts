import NextImage from 'next/image';

import { SectionTitle as DefaultSectionTitle, Typography } from 'modules/ui';

import { styled } from 'stitches.config';

export const Card = styled('div', {
    maxWidth: 1256,
    margin: '5rem auto 0',
    background: 'linear-gradient(261.46deg, #FFFFFF 0%, #FBFDFF 13.03%, #F0F5FF 100%)',
});

export const SectionTitle = styled(DefaultSectionTitle, {
    textAlign: 'left',
    margin: 0,
    fontSize: '2rem',
    lineHeight: 1.125,

    '@lg': {
        fontSize: '2.5rem',
        lineHeight: 1.5,
    },
});

export const ContentContainer = styled('div', {
    position: 'relative',
    zIndex: 3,

    '@lg': {
        maxWidth: 530,
        width: '100%',
    },
});

export const Description = styled(Typography, {
    margin: '1rem 0 2rem',
});

export const ImageContainer = styled('div', {
    position: 'relative',
    backgroundColor: '$white',
    marginRight: '-1.5rem',
    marginLeft: '-1.5rem',
    marginTop: '-2rem',

    '&:before': {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        height: '50%',
        background: 'linear-gradient(261.46deg, #FFFFFF 0%, #FBFDFF 13.03%, #F0F5FF 100%)',
        content: '""',
        zIndex: 1,
    },

    '@md': {
        backgroundColor: 'transparent',
        marginRight: 0,
        marginLeft: 0,

        '&::before': { display: 'none' },
    },
});

export const DesktopImage = styled(NextImage, {
    display: 'none',

    '@md': {
        display: 'block',
        width: 420,
        height: 294,
        marginTop: '2.5rem',
        objectFit: 'contain',
    },

    '@lg': {
        width: 524,
        height: 366,
        marginTop: 0,
    },
});

export const MobileImage = styled(NextImage, {
    display: 'block',
    objectFit: 'cover',
    objectPosition: 'center',
    width: '100vw',
    height: 530,
    position: 'relative',
    zIndex: 2,
    left: '50%',
    transform: 'translateX(-50%)',

    '@md': {
        display: 'none',
    },
});

export const Container = styled('div', {
    maxWidth: 1088,
    display: 'flex',
    flexDirection: 'column',
    padding: '$mobileContentSidePadding',
    paddingTop: '4rem',

    '@lg': {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: '4.5rem',
        paddingBottom: '4.5rem',
        margin: '8rem auto 0',
    },
});

export const Link = styled('a', {
    zIndex: 3,

    '@lg': {
        zIndex: 0,
    },
});
