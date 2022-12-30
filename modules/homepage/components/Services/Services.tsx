import { AnimationOnScroll } from 'react-animation-on-scroll';

import { SectionTitle, SectionTitleHighlighted } from 'modules/ui';
import config from 'config';

import * as Styled from './Services.styles';
import { RealEstate } from './RealEstate';
import { RealEstateLists } from './RealEstateLists';
import { Investments } from './Investments';
import { InvestmentsList } from './InvestmentsList';
import { Assets } from './Assets';
import { AssetsList } from './AssetsList';

export const Services = () => (
    <Styled.Section>
        <SectionTitle>
            Naše <SectionTitleHighlighted>služby</SectionTitleHighlighted>
        </SectionTitle>

        <Styled.Description lineHeight="large" id={config.sections.services}>
            Návrh vhodného řešení v oblasti nemovitostí, investic nebo zabezpečení je pouze naše základní nabídka. Na
            přání klienta můžeme také průběžně ověřovat a korigovat tato řešení až do konce jejich platnosti. Zredukuje
            se tím potenciálně škodlivý vliv změn v úrokových sazbách, na kapitálových trzích nebo v jeho životě. Právě
            tento servis je pravý význam dlouhodobé správy aktiv.
        </Styled.Description>
        <RealEstate />
        <RealEstateLists />
        <Investments />
        <InvestmentsList />
        <Assets />
        <AssetsList />
    </Styled.Section>
);
