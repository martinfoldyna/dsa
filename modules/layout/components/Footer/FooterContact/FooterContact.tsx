import { At, Clock, Marker, Phone, Typography } from 'modules/ui';
import * as Styled from './FooterContact.styles';

const contactItems = [
    {
        icon: <Marker />,
        title: 'Adresa',
        listItems: ['Rumjancevova 696/3,', '46001 Liberec'],
    },
    {
        icon: <Clock />,
        title: 'Otevírací hodiny',
        listItems: ['pondělí – pátek', 'dle telefonické domluvy'],
    },
    {
        icon: <Phone />,
        title: 'Telefon',
        listItems: [
            <Styled.TelText key="martin-tel">
                Martin Chalupa: <Styled.Link href="tel:+420725416500">725 416 500</Styled.Link>
            </Styled.TelText>,
            <Styled.TelText key="jakub-tel">
                Jakub Vencovský: <Styled.Link href="tel:+420776886998">776 886 998</Styled.Link>
            </Styled.TelText>,
        ],
    },
    {
        icon: <At />,
        title: 'Email',
        listItems: [
            <Styled.Link key="email-link" href="mailto:info@dsaktiv.cz">
                info@dsaktiv.cz
            </Styled.Link>,
        ],
    },
];

export const FooterContact = () => (
    <Styled.Container>
        {contactItems.map(item => (
            <Styled.ContainerItem key={item.title}>
                <Styled.Icon>{item.icon}</Styled.Icon>
                <Typography lineHeight="medium" fontSize="medium" css={{ fontWeight: 500 }}>
                    {item.title}
                </Typography>
                <Styled.List>
                    {item.listItems.map((listItem, index) => (
                        <Styled.ListItem key={index}>
                            <span>{listItem}</span>
                        </Styled.ListItem>
                    ))}
                </Styled.List>
            </Styled.ContainerItem>
        ))}
    </Styled.Container>
);
