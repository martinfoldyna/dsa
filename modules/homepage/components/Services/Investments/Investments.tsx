import * as Styled from './Investments.styles';
import { Button, Calc, SectionTitleHighlighted, Image, BarChart } from 'modules/ui';
import investmentsImage from 'public/investments.png';

export const Investments = () => (
    <Styled.Container>
        <Styled.ContentTemplate>
            <Styled.ImageContainer>
                <Image backdropPosition="bl" src={investmentsImage} alt="Nemovitosti" />
                <Styled.StripesPattern />
            </Styled.ImageContainer>
            <div>
                <Styled.SectionTitle as="h3">
                    Služby v oblasti <br />
                    <SectionTitleHighlighted>spoření a investic</SectionTitleHighlighted>
                </Styled.SectionTitle>
                <Styled.Description lineHeight="large">
                    Nevyznáte se v možnostech na kapitálových trzích nebo ve spoření? Nevadí! Naše vlastní zkušenost a
                    spolupráce s dalšími profesionály z oboru z nás dělá vhodné průvodce. Nabízíme také pravidelné
                    vyhodnocování vašeho portfolia s ohledem na tržní změny.
                </Styled.Description>
                <Styled.ButtonsContainer>
                    <div>
                        <Styled.ButtonLabel>Kolik investovat/spořit?</Styled.ButtonLabel>
                        <Button type="secondary" icon={<BarChart />}>
                            Spořící kalkulačka
                        </Button>
                    </div>
                    <div>
                        <Styled.ButtonLabel>Jak si vytvořit rentu?</Styled.ButtonLabel>
                        <Button type="secondary" icon={<Calc />}>
                            Kalkulačka renty
                        </Button>
                    </div>
                </Styled.ButtonsContainer>
            </div>
        </Styled.ContentTemplate>
    </Styled.Container>
);
