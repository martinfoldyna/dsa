import { styled } from 'stitches.config';
import NextImage from 'next/image';
import { LinkedIn } from 'modules/ui';

export const Card = styled('div', {
    padding: '1.75rem 1.5rem',
    background: 'linear-gradient(261.46deg, #FFFFFF 0%, #FBFDFF 8.97%, #F0F5FF 35.02%)',
    display: 'flex',

    '@lg': {
        width: 392,
    },
});

const BasicText = styled('p', {
    lineHeight: '1.75rem',
    margin: 0,
});

export const Name = styled(BasicText, {
    color: '$blue',
    fontSize: '1.25rem',
});

export const Role = styled(BasicText, {
    fontSize: '1rem',
});

export const Image = styled(NextImage, {
    width: 56,
    height: 56,
    marginRight: '1.3125rem',
});

export const LinkedInIcon = styled(LinkedIn, {
    marginTop: '0.375rem',
    color: '$blue',
});
