import { styled } from 'stitches.config';
import { Typography } from 'modules/ui';

export const Section = styled('section', {});

export const Description = styled(Typography, {
    maxWidth: 688,
    margin: '0 auto',
    textAlign: 'center',
    padding: '$mobileContentSidePadding',

    '@md': {
        padding: 0,
    },
});
