import * as Styled from './HeroSection.styles';

export const HeroSection = () => (
    <Styled.Container>
        <Styled.ContentContainer>
            <Styled.Title>
                Propojujeme služby ze <Styled.AccentTitle>všech finančních oblastí</Styled.AccentTitle> tak, aby
                přinášely maximální užitek.
            </Styled.Title>
            <Styled.Text>Dojednejte si první nezávaznou konzultaci zdarma.</Styled.Text>
            <Styled.Button>Kontaktujte nás</Styled.Button>
        </Styled.ContentContainer>
    </Styled.Container>
);
