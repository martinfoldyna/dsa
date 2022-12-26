import * as Styled from './HeroSection.styles';
import heroImage from 'public/heroImage.png';

export const HeroSection = () => (
    <Styled.Container>
        <Styled.MobileBackdrop />
        <Styled.ContentContainer>
            <Styled.TextContainer>
                <Styled.Title>
                    Propojujeme služby ze <Styled.AccentTitle>všech finančních oblastí</Styled.AccentTitle> tak, aby
                    přinášely maximální užitek.
                </Styled.Title>
                <Styled.Text>Dojednejte si první nezávaznou konzultaci zdarma.</Styled.Text>
                <Styled.Button>Kontaktujte nás</Styled.Button>
            </Styled.TextContainer>
            <Styled.ImageContainer>
                <Styled.Image src={heroImage} priority alt="člověk s počítačem v ruce" />
                <Styled.Stripes />
                <Styled.MobileStripes />
            </Styled.ImageContainer>
        </Styled.ContentContainer>
    </Styled.Container>
);
