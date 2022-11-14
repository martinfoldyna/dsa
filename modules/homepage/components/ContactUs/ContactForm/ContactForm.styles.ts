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

    '@md': {
        gridTemplateColumns: '1fr 1fr',
        gridTemplateRows: '50px 1fr',
    },
});
export const Input = styled('input', {
    padding: '0.8125rem 1.25rem',
    border: '1px solid $lightBlueBorder',

    '&::placeholder': {
        fontSize: '1rem',
        lineHeight: '1.5rem',
        fontWeight: 300,
        color: '$formPlaceholderText',
    },
});
export const Textarea = styled('textarea', {
    resize: 'none',
    display: 'flex',
    border: '1px solid $lightBlueBorder',
    padding: '0.8125rem 1rem',
    minHeight: 195,

    '&::placeholder': {
        fontSize: '1rem',
        lineHeight: '1.5rem',
        fontWeight: 300,
        color: '$formPlaceholderText',
    },

    '@md': {
        gridColumnStart: 1,
        gridColumnEnd: 3,
        minHeight: 231,
    },
});

export const Checkmark = styled(CheckmarkIcon, {
    position: 'absolute',
    top: 0,
    left: 0,
});

export const CheckboxLabel = styled('label', {
    display: 'flex',
    alignItems: 'flex-start',
    fontSize: '0.75rem',
    lineHeight: '1rem',
    marginBottom: '2.5rem',

    '@md': {
        maxWidth: 210,
        marginBottom: 0,
    },
});
export const Checkbox = styled('input', {
    marginRight: '0.5rem',
    border: '1px solid $checkboxBorder',
    borderRadius: 0,

    height: 16,
    flex: '0 0 16px',

    appearance: 'none',
    backgroundColor: '#fafafa',
    display: 'inline-block',
    position: 'relative',

    '&:checked': {
        backgroundColor: '#e9ecee',
        border: '1px solid #adb8c0',
        boxShadow:
            '0 1px 2px rgba(0,0,0,0.05), inset 0px -15px 10px -12px rgba(0,0,0,0.05), inset 15px 10px -12px rgba(255,255,255,0.1)',
        color: '#99a1a7',
    },

    [`&:checked + ${Checkmark}`]: {
        zIndex: 1,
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
