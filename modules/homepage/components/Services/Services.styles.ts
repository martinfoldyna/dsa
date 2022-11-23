import { styled } from 'stitches.config';
import { Typography } from 'modules/ui';

export const Section = styled('section', {});

export const Description = styled(Typography, {
    maxWidth: 736,
    margin: '0 auto',
    textAlign: 'center',
    padding: '$mobileContentSidePadding',
});
