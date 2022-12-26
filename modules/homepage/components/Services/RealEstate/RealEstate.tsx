import { AnimationOnScroll } from 'react-animation-on-scroll';

import { SectionTitleHighlighted } from 'modules/ui';
import config from 'config';

import * as Styled from './RealEstate.styles';

import { Image } from 'modules/ui/components/Image';
import { RealEstateCalcDialog } from './RealEstateCalcDialog';
import { MortgageCalcDialog } from './MortgageCalcDialog';

import realEstateImage from 'public/realestate.png';

export const RealEstate = () => (
    <AnimationOnScroll animateIn={config.animations.fadeIn}>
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
                            <Styled.ButtonLabel>Chci koupit nebo prodat nemovitost:</Styled.ButtonLabel>
                            <RealEstateCalcDialog />
                        </div>
                        <div>
                            <Styled.ButtonLabel>Spočítat splátku hypotéky:</Styled.ButtonLabel>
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
    </AnimationOnScroll>
);
