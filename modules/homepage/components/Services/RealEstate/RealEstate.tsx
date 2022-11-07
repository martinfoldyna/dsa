import realEstateImage from 'public/realestate.png';

import { Button, Calc, SectionTitleHighlighted, StripesPattern } from 'modules/ui';

import * as Styled from './RealEstate.styles';
import { Image } from 'modules/ui/components/Image';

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
                    <Button type="secondary" icon={<Calc />}>
                        Realitní kalkulačka
                    </Button>
                    <Button type="secondary" icon={<Calc />}>
                        Hypoteční kalkulačka
                    </Button>
                </Styled.ButtonsContainer>
            </Styled.TextContent>
            <Styled.ImageContainer>
                <Image backdropPosition="br" src={realEstateImage} alt="Nemovitosti" />
                <Styled.StripesPattern />
            </Styled.ImageContainer>
        </Styled.ContentTemplate>
    </Styled.Container>
);
