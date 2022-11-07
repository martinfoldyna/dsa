import * as Styled from './Assets.styles';
import { Button, Calc, SectionTitleHighlighted, Image, BarChart } from 'modules/ui';
import assetsImage from 'public/assets.png';

export const Assets = () => (
    <Styled.Container>
        <Styled.ContentTemplate>
            <Styled.TextContent>
                <Styled.SectionTitle as="h3">
                    Zabezpečení <br />
                    <SectionTitleHighlighted>majetku a příjmu</SectionTitleHighlighted>
                </Styled.SectionTitle>
                <Styled.Description lineHeight="large">
                    Úspěch zabezpečení je vždy ovlivněn správným nastavením pojistných částek a výběrem vhodné
                    pojišťovny. Naše služba je proto postavena na důkladné analýze klienta a bezchybné analýze produktu
                    a jeho podmínek. K tomu užíváme vlastní software, profesionální srovnávač produktů a letitou
                    zkušenost.
                </Styled.Description>
            </Styled.TextContent>
            <Styled.ImageContainer>
                <Image backdropPosition="br" src={assetsImage} alt="Zabezpečení majetku a příjmu" />
                <Styled.StripesPattern />
            </Styled.ImageContainer>
        </Styled.ContentTemplate>
    </Styled.Container>
);
