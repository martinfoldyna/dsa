import { styled } from 'stitches.config';
import * as ServicesSection from '../ServicesSection';

export * from '../ServicesSection';

export const Container = styled(ServicesSection.Container, {
    '@md': {
        marginTop: '4.0625rem',
    },
});
