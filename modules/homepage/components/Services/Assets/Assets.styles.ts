import { styled } from 'stitches.config';

import * as ServicesSection from '../ServicesSection';

export * from '../ServicesSection';

export const Description = styled(ServicesSection.Description, {
    '@lg': {
        maxWidth: 381,
    },
});
