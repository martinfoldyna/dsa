import { AnimationOnScroll } from 'react-animation-on-scroll';

import { SectionTitleHighlighted, Image } from 'modules/ui';
import config from 'config';

import investmentsImage from 'public/investments.png';
import * as Styled from './Investments.styles';
import { SavingCalcDialog } from './SavingCalcDialog';
import { RentCalcDialog } from './RentCalcDialog';

export const Investments = () => (
    <AnimationOnScroll animateIn={config.animations.fadeIn}>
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
                        Nevyznáte se v možnostech na kapitálových trzích nebo ve spoření? Nevadí! Naše vlastní zkušenost
                        a spolupráce s dalšími profesionály z oboru z nás dělá vhodné průvodce. Nabízíme také pravidelné
                        vyhodnocování vašeho portfolia s ohledem na tržní změny.
                    </Styled.Description>
                    <Styled.ButtonsContainer>
                        <div>
                            <Styled.ButtonLabel>Kolik investovat/spořit?</Styled.ButtonLabel>
                            <SavingCalcDialog />
                        </div>
                        <div>
                            <Styled.ButtonLabel>Jak si vytvořit rentu?</Styled.ButtonLabel>
                            <RentCalcDialog />
                        </div>
                    </Styled.ButtonsContainer>
                </div>
            </Styled.ContentTemplate>
        </Styled.Container>
    </AnimationOnScroll>
);
