import { styled } from 'stitches.config';
import { Logo as SVGLogo, CurrentColorLogo as SVGWhiteLogo, Typography } from 'modules/ui';

export const Container = styled('div', {
    padding: '2.375rem 0 1.25rem',
    backgroundColor: '$blueDarken',

    '@md': {
        padding: 0,
    },
});

export const Content = styled('div', {
    maxWidth: 1304,
    margin: '0 auto',
    color: '$tertiary',
    padding: '$mobileContentSidePadding',

    '@md': {
        paddingTop: '3.6875rem',
        paddingBottom: '1.75rem',
    },
});

export const ContentContainer = styled('div', {
    '@sm': {
        display: 'flex',
    },
});

const logoStyles = {
    marginBottom: '1.5rem',
    height: 39,
    width: 87,

    '@md': {
        marginBottom: 0,
    },
};

export const WhiteLogo = styled(SVGWhiteLogo, logoStyles);

export const Logo = styled(SVGLogo, logoStyles);

export const Text = styled(Typography, {
    fontSize: '0.75rem',
    lineHeight: '0.875rem',

    '@sm': {
        marginLeft: '3.0625rem',
    },
});

export const List = styled('ul', {
    margin: 0,
    paddingLeft: '0.875rem',
});

export const Copy = styled(Text, {
    marginTop: '2.625rem',
    textAlign: 'center',
});

export const Link = styled('a', {
    color: 'inherit',
    textDecoration: 'underline',

    '&:hover': {
        opacity: 0.8,
    },
});
