import * as Styled from './Button.styles';
import type { ButtonHTMLAttributes, ForwardedRef, ReactNode } from 'react';
import { forwardRef } from 'react';

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
    type?: 'primary' | 'secondary' | 'outline';
    icon?: ReactNode;
}

const ButtonComponent = (
    { children, icon, type = 'primary', ...rest }: ButtonProps,
    ref: ForwardedRef<HTMLButtonElement>,
) => (
    <Styled.Button type={type} ref={ref} {...rest}>
        {children}
        {icon && <Styled.IconContainer>{icon}</Styled.IconContainer>}
    </Styled.Button>
);

export const Button = forwardRef(ButtonComponent);
