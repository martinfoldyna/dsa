import { SectionTitle, SectionTitleHighlighted } from 'modules/ui';
import * as Styled from './Services.styles';
import { RealEstate } from './RealEstate';
import { RealEstateLists } from './RealEstateLists';

export const Services = () => (
    <Styled.Section>
        <SectionTitle>
            Naše <SectionTitleHighlighted>služby</SectionTitleHighlighted>
        </SectionTitle>
        <Styled.Description lineHeight="large">
            Návrh vhodného řešení v oblasti nemovitostí, investic nebo zabezpečení je pouze naše základní nabídka. Na
            přání klienta můžeme také průběžně ověřovat a korigovat tato řešení až do konce jejich platnosti. Zredukuje
            se tím potenciálně škodlivý vliv změn v úrokových sazbách, na kapitálových trzích nebo v jeho životě. Právě
            tento servis je pravý význam dlouhodobé správy aktiv.
        </Styled.Description>
        <RealEstate />
        <RealEstateLists />
    </Styled.Section>
);
