import { SectionTitleHighlighted } from 'modules/ui';
import config from 'config';

import * as Styled from './AboutUs.styles';
import { PersonCard } from './PersonCard';

import martinImage from 'public/martin.png';
import jakubImage from 'public/jakub.png';

export const AboutUs = () => (
    <Styled.Container id={config.sections.aboutUs}>
        <div>
            <Styled.Title>
                Kdo <SectionTitleHighlighted>jsme?</SectionTitleHighlighted>
            </Styled.Title>
            <Styled.Description lineHeight="xLarge">
                Společnost Dlouhodobá správa aktiv s.r.o. vznikla v roce 2015 po předchozí spolupráci Jakuba Vencovského
                a Martina Chalupy. Již od svého počátku se zaměřuje na finanční oblast jako celek. Nenabízí proto jen
                produkty, ale řešení celkové finanční situace klienta.
            </Styled.Description>
        </div>
        <Styled.CardsContainer>
            <PersonCard
                imageSrc={jakubImage}
                name="Jakub Vencovský"
                role="Jednatel"
                linkedInHref="https://www.linkedin.com/in/martin-chalupa-4a3027142/"
            />
            <PersonCard
                imageSrc={martinImage}
                name="Martin Chalupa"
                role="Jednatel"
                linkedInHref="https://www.linkedin.com/in/jakub-vencovsk%C3%BD-2539a5144/"
            />
        </Styled.CardsContainer>
    </Styled.Container>
);
