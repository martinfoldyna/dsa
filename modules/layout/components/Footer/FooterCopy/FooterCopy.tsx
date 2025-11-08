import * as Styled from './FooterCopy.styles';

export const FooterCopy = () => (
    <Styled.Container>
        <Styled.Content>
            <Styled.ContentContainer>
                <div>
                    <Styled.WhiteLogo />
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
                    <span>
                        Společnost DSA - Dlouhodobá správa aktiv, s.r.o., má platné živnostenské oprávněním mimo jiné s
                        předmětem podnikání realitní zprostředkování – viz živnostenský rejstřík:{' '}
                        <Styled.Link
                            href="https://www.rzp.cz/verejne-udaje/cs/udaje/vyber-subjektu"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            https://www.rzp.cz/verejne-udaje/cs/udaje/vyber-subjektu
                        </Styled.Link>
                        .
                    </span>
                    <span>
                        Společnost DSA - Dlouhodobá správa aktiv, s.r.o. je provozovatelem a vlastníkem těchto
                        internetových stránek: www.dsaktiv.cz.
                    </span>
                    <span>
                        Veškerý obsah těchto internetových stránek má pouze informativní a nezávazný charakter, a
                        nepředstavuje závaznou nabídku k uzavření jakékoli smlouvy, ani návrh dodat zboží či služby ve
                        smyslu § 1732 odst. 1, odst. 2 zákona č. 89/2012 Sb., občanský zákoník, ve znění pozdějších
                        předpisů.
                    </span>
                    <span>
                        Provozovatel a vlastník těchto internetových stránek si vyhrazuje právo kdykoliv změnit obsah
                        těchto internetových stránek.
                    </span>
                    <span>
                        Tyto internetové stránky včetně veškerého jejich obsahu a skutečnosti, práva a povinnosti z nich
                        vyplývající se řídí právním řádem České republiky. Určuje se pravomoc českých soudů rozhodovat
                        právní spory z titulu těchto internetových stránek.
                    </span>
                </Styled.Text>
            </Styled.ContentContainer>
            <Styled.Copy>&copy; DSAktiv {new Date().getFullYear()} | Made by Monium</Styled.Copy>
        </Styled.Content>
    </Styled.Container>
);
