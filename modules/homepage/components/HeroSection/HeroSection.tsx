import { Button } from 'modules/ui';
import * as Styled from './HeroSection.styles';

export const HeroSection = () => {
    return (
        <Styled.Container>
            <Styled.ContentContainer>
                <Styled.Title>
                    Propojujeme služby ze <Styled.AccentTitle>všech finančních oblastí</Styled.AccentTitle> tak, aby
                    přinášely maximální užitek.
                </Styled.Title>
                <Button>Kontaktujte nás</Button>
            </Styled.ContentContainer>
        </Styled.Container>
    );
};
