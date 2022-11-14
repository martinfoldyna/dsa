import { styled } from 'stitches.config';

export const Card = styled('div', {});
export const Name = styled('p', {
    margin: '0 0 0.5rem',
    wordBreak: 'keep-all',
    fontSize: '1.125rem',
    lineHeight: '1.5rem',
    color: '$text',
});
export const Role = styled('p', {
    margin: 0,
    maxWidth: 184,

    fontSize: '0.875rem',
    lineHeight: 1.43,
    color: '$secondaryText',
    fontWeight: 300,
});
