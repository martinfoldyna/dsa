import { AnimationOnScroll } from 'react-animation-on-scroll';

import { OrderedList } from 'modules/ui';
import config from 'config';

import * as Styled from './AssetsList.styles';

const listItems = [
    'Pojištěním osob',
    'Pojištěním odpovědnosti',
    'Pojištěním nemovitosti a domácnosti',
    'Pojištění firem',
    'Pojištěním vozidel',
    'Administrativní podporou při vyřizování pojistné události',
];

export const AssetsList = () => (
    <AnimationOnScroll animateIn={config.animations.fadeIn}>
        <Styled.Container>
            <Styled.SectionTitle>Zabýváme se</Styled.SectionTitle>
            <Styled.List>
                {listItems.map(item => (
                    <OrderedList.ListItem key={item}>{item}</OrderedList.ListItem>
                ))}
            </Styled.List>
        </Styled.Container>
    </AnimationOnScroll>
);
