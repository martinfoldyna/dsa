import NextLink from 'next/link';

import { styled } from 'stitches.config';
import { Logo as LogoIcon } from 'modules/ui';

export const Container = styled('header', {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,

    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',

    borderBottom: '1px solid $separator',

    padding: '0.75rem 1.5rem 1rem',

    '@md': {
        padding: '1rem 1.5rem',
    },
});

export const Backdrop = styled('div', {
    backgroundColor: '#ffffffe8',
    backdropFilter: 'blur(20px)',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    zIndex: -1,
});

export const LinksContainer = styled('div', {
    display: 'flex',
    marginRight: '1rem',
    gap: '1.25rem',

    '@lg': {
        marginRight: '3.125rem',
        gap: '3.25rem',
    },
});

export const ContentContainer = styled('div', {
    display: 'none',

    '@md': {
        display: 'flex',
        alignItems: 'center',
    },
});

export const Link = styled(NextLink, {
    color: '$text',
    textDecoration: 'none',
});

export const Logo = styled(LogoIcon, {
    width: 106,
    height: 37,

    '@md': {
        width: 135,
        height: 50,
    },
});

export const MobileContentContainer = styled('div', {
    display: 'flex',
    alignItems: 'center',
    color: '$blue',

    '@md': {
        display: 'none',
    },
});
