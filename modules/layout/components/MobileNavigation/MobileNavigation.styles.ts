import NextLink from 'next/link';

import { styled } from 'stitches.config';
import { Logo as SVGLogo } from 'modules/ui';

const sidePadding = '1.3125rem';

export const Logo = styled(SVGLogo, {
    width: 106,
    height: 37,
});

export const Container = styled('div', {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '$blueGradient',
    color: '$white',
    padding: `0.75rem ${sidePadding}`,
});

export const Header = styled('div', {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: '0.9375rem',
});

export const Separator = styled('div', {
    position: 'relative',

    '&::after': {
        position: 'absolute',
        bottom: 0,
        height: 1,
        backgroundColor: '$white20',
        left: `-${sidePadding}`,
        right: `-${sidePadding}`,
        content: "''",
    },
});

export const LinksContainer = styled('div', {
    marginBottom: '2rem',
});

export const Link = styled(NextLink, {
    fontSize: '1.5rem',
    lineHeight: '2.25rem',
    color: '$white',
    textDecoration: 'none',
    padding: '1.375rem 0 1.125rem',
    display: 'block',
});
