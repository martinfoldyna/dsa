import realEstateImage from 'public/realestate.png';

import { Button, Calc, SectionTitleHighlighted } from 'modules/ui';

import * as Styled from '../ServicesSection';
import { Image } from 'modules/ui/components/Image';
import { RealEstateCalcDialog } from './RealEstateCalcDialog';
import { MortgageCalcDialog } from './MortgageCalcDialog';

export const RealEstate = () => (
    <Styled.Container>
        <Styled.ContentTemplate>
            <Styled.TextContent>
                <Styled.SectionTitle as="h3">
                    Nákup a prodej <br />
                    <SectionTitleHighlighted>nemovitosti</SectionTitleHighlighted>
                </Styled.SectionTitle>
                <Styled.Description lineHeight="large">
                    Poskytujeme kompletní servis týkající se koupě, financování a prodeje nemovitosti.
                </Styled.Description>
                <Styled.ButtonsContainer>
                    <div>
                        <Styled.ButtonLabel>Kolik investovat/spořit?</Styled.ButtonLabel>
                        <RealEstateCalcDialog />
                    </div>
                    <div>
                        <Styled.ButtonLabel>Jak si vytvořit rentu?</Styled.ButtonLabel>
                        <MortgageCalcDialog />
                    </div>
                </Styled.ButtonsContainer>
            </Styled.TextContent>
            <Styled.ImageContainer>
                <Image backdropPosition="br" src={realEstateImage} alt="Nemovitosti" />
                <Styled.StripesPattern />
            </Styled.ImageContainer>
        </Styled.ContentTemplate>
    </Styled.Container>
);
