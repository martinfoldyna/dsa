import type { ImageProps as NextImageProps } from 'next/image';
import * as Styled from './Image.styles';

interface ImageProps extends NextImageProps {
    backdropPosition: 'tl' | 'tr' | 'bl' | 'br';
}

export const Image = ({ backdropPosition, ...rest }: ImageProps) => {
    return (
        <Styled.ImageContainer>
            <Styled.Container>
                <Styled.MobileImage {...rest} />
                <Styled.DesktopImage fill {...rest} />
                <Styled.Backdrop position={backdropPosition} />
            </Styled.Container>
        </Styled.ImageContainer>
    );
};
