import { styled } from 'stitches.config';

import * as ServicesSection from '../ServicesSection';

export * from '../ServicesSection';

export const Description = styled(ServicesSection.Description, {
    maxWidth: 375,
});

export const StripesPattern = styled(ServicesSection.StripesPattern, {
    transform: 'scale(-1, 1)',
});

export const ImageContainer = styled(ServicesSection.ImageContainer, {
    order: 1,

    '@md': {
        order: 0,
    },
});
