import { SectionTitleHighlighted } from 'modules/ui';

import * as Styled from './AboutUs.styles';
import { PersonCard } from './PersonCard';

import martinImage from 'public/martin.png';
import jakubImage from 'public/jakub.png';

export const AboutUs = () => (
    <Styled.Container>
        <Styled.Content>
            <Styled.Title>
                Kdo <SectionTitleHighlighted>jsme?</SectionTitleHighlighted>
            </Styled.Title>
            <Styled.Description lineHeight="xLarge">
                Společnost Dlouhodobá správa aktiv s.r.o. vznikla v roce 2015 po předchozí spolupráci Jakuba Vencovského
                a Martina Chalupy. Již od svého počátku se zaměřuje na finanční oblast jako celek. Nenabízí proto jen
                produkty, ale řešení celkové finanční situace klienta.
            </Styled.Description>
        </Styled.Content>
        <Styled.CardsContainer>
            <PersonCard imageSrc={jakubImage} name="Jakub Vencovský" role="Jednatel" linkedInHref="#" />
            <PersonCard imageSrc={martinImage} name="Martin Chalupa" role="Jednatel" linkedInHref="#" />
        </Styled.CardsContainer>
    </Styled.Container>
);
