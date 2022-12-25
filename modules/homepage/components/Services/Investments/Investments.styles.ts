import { styled } from 'stitches.config';

import * as ServicesSection from '../ServicesSection';

export * from '../ServicesSection';

export const Container = styled(ServicesSection.Container, {
    '@md': {
        marginTop: '12.5625rem',
    },
});

export const Description = styled(ServicesSection.Description, {
    maxWidth: 375,
});

export const StripesPattern = styled(ServicesSection.StripesPattern, {
    transform: 'scale(-1, 1)',
    left: -100,
});

export const ImageContainer = styled(ServicesSection.ImageContainer, {
    order: 1,

    '@md': {
        marginRight: '1rem',
        order: 0,
    },
    '@lg': {
        marginRight: 0,
    },
});
