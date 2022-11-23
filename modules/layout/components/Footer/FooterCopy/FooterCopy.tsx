import * as Styled from './FooterCopy.styles';

export const FooterCopy = () => (
    <Styled.Container>
        <Styled.Content>
            <Styled.ContentContainer>
                <div>
                    <Styled.Logo currentColor />
                </div>
                <Styled.Text as="div">
                    <span>
                        Finanční služby propagované a nabízené na tomto webu poskytuje společnost DSA – Dlouhodobá
                        správa aktiv, s.r.o. a zde uvedení poradci jako fyzické osoby, kteří jsou v oblasti:
                    </span>
                    <Styled.List>
                        <li>
                            pojištění registrovaní podle zákona č. 38/2004 Sb. jako podřízení pojišťovací
                            zprostředkovatelé pojišťovacího agenta
                        </li>
                        <li>
                            investic a doplňkového penzijního spoření podle zákona č. 256/2004 Sb. jako vázaní zástupci
                            investičního zprostředkovatele,
                        </li>
                        <li>
                            spotřebitelských úvěrů podle zákona č. 257/2016 Sb. jako vázaní zástupci samostatného
                            zprostředkovatele spotřebitelského úvěru,
                        </li>
                    </Styled.List>
                    <span>
                        společnosti SAB servis s.r.o., IČO: 24704008, se sídlem Praha 1 – Nové Město, Jungmannova
                        748/30, PSČ 11000. Tuto skutečnost je možné ověřit v Seznamu regulovaných a registrovaných
                        subjektů finančního trhu České národní banky na http://www.cnb.cz/cnb/jerrs, kde také najdete
                        aktuální podrobnosti o registraci a jejím rozsahu.
                    </span>
                </Styled.Text>
            </Styled.ContentContainer>
            <Styled.Copy>&copy; DSAktiv 2022 | Made by Monium</Styled.Copy>
        </Styled.Content>
    </Styled.Container>
);
