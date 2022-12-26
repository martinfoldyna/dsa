import { AnimationOnScroll } from 'react-animation-on-scroll';

import { OrderedList } from 'modules/ui';

import * as Styled from './InvestmentsList.styles';
import config from '../../../../../config';

const listItems = [
    'Konzultace investičních záměrů',
    'Konzultace a pomoc s výběrem a správou bytu, který je určený k investici',
    'Pomoc při výběru vhodného investičního/spořícího nástroje',
    'Pravidelná kontrola vhodnosti inv. portfolia a návrh změn s ohledem na změny trhu a klientovu situaci',
    'Příprava individuálních řešení: zhodnocení úspor, zajištění na stáří, čerpání finanční renty atd.',
    'V rámci „online šanonu“ vidí klient vždy aktuální hodnotu portfolia',
];

export const InvestmentsList = () => (
    <AnimationOnScroll animateIn={config.animations.fadeIn}>
        <Styled.Container>
            <Styled.SectionTitle>S čím pomáháme</Styled.SectionTitle>
            <Styled.List>
                {listItems.map(item => (
                    <OrderedList.ListItem key={item}>{item}</OrderedList.ListItem>
                ))}
            </Styled.List>
        </Styled.Container>
    </AnimationOnScroll>
);
