import * as Styled from './AssetsList.styles';
import { OrderedList } from 'modules/ui';

const listItems = [
    'Pojištěním osob',
    'Pojištěním odpovědnosti',
    'Pojištěním nemovitosti a domácnosti',
    'Pojištění firem',
    'Pojištěním vozidel',
    'Administrativní podporou při vyřizování pojistné události',
];

export const AssetsList = () => (
    <Styled.Container>
        <Styled.SectionTitle>Zabýváme se</Styled.SectionTitle>
        <Styled.List>
            {listItems.map(item => (
                <OrderedList.ListItem key={item}>{item}</OrderedList.ListItem>
            ))}
        </Styled.List>
    </Styled.Container>
);
