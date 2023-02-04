import NextLink from 'next/link';
import ReactRecaptcha from 'react-google-recaptcha';

import { styled } from 'stitches.config';
import { Checkmark as CheckmarkIcon } from 'modules/ui';

export const Container = styled('div', {});
export const SmallText = styled('span', {
    display: 'none',

    color: '$formPlaceholderText',
    fontSize: '0.75rem',
    lineHeight: '1.125rem',
    fontWeight: 300,

    '@md': {
        display: 'block',
    },
});
export const Form = styled('form', {});
export const FormContent = styled('div', {
    display: 'grid',
    rowGap: '0.5rem',
    columnGap: '1rem',

    '@lg': {
        gridTemplateColumns: '1fr 1fr',
        gridTemplateRows: '50px 1fr',
    },
});
export const Input = styled('input', {
    padding: '0.8125rem 1.25rem',
    border: '1px solid $lightBlueBorder',
    width: '100%',
    boxSizing: 'border-box',

    '&::placeholder': {
        fontSize: '1rem',
        lineHeight: '1.5rem',
        fontWeight: 300,
        color: '$formPlaceholderText',
    },

    '@lg': {
        width: 'auto',
    },
});
export const Textarea = styled('textarea', {
    resize: 'none',
    display: 'flex',
    border: '1px solid $lightBlueBorder',
    padding: '0.8125rem 1rem',
    minHeight: 195,
    width: '100%',
    boxSizing: 'border-box',

    '&::placeholder': {
        fontSize: '1rem',
        lineHeight: '1.5rem',
        fontWeight: 300,
        color: '$formPlaceholderText',
    },

    '@lg': {
        gridColumnStart: 1,
        gridColumnEnd: 3,
        minHeight: 231,
        width: 'auto',
    },
});

export const Checkmark = styled(CheckmarkIcon, {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 2,
});

export const FormItem = styled('div', {
    display: 'flex',
    alignItems: 'flex-start',
    marginBottom: '2.5rem',

    '@md': {
        maxWidth: 210,
        marginBottom: 0,
    },
});

export const CheckboxLabel = styled('label', {
    fontSize: '0.75rem',
    lineHeight: '1rem',
    position: 'relative',
    display: 'flex',
    cursor: 'pointer',
});

export const Checkbox = styled('input', {
    marginRight: '0.5rem',
    border: '1px solid $checkboxBorder',
    borderRadius: 0,

    width: 16,
    height: 16,
    flex: '0 0 16px',

    appearance: 'none',
    backgroundColor: '#fafafa',
    display: 'inline-block',
    position: 'relative',
    zIndex: 3,

    '&:checked': {
        backgroundColor: '$blue',
        border: '1px solid $blue',
        zIndex: 1,
        color: '#99a1a7',
    },
});
export const ActionContainer = styled('div', {
    display: 'flex',
    marginTop: '1rem',
    flexDirection: 'column',

    '@md': {
        justifyContent: 'space-between',
        flexDirection: 'row',
    },
});

export const Link = styled(NextLink, {
    color: 'inherit',
    textDecoration: 'underline',
});
export const ReCAPTCHA = styled(ReactRecaptcha, {
    display: 'none',
});
