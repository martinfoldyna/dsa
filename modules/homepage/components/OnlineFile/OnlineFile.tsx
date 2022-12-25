import { AnimationOnScroll } from 'react-animation-on-scroll';

import { Button, SectionTitleHighlighted } from 'modules/ui';
import config from 'config';

import fileDesktopImage from 'public/fileDesktop.png';
import fileDesktopImageMobile from 'public/fileDesktopMobile.png';

import * as Styled from './OnlineFile.styles';

export const OnlineFile = () => (
    <AnimationOnScroll animateIn={config.animations.fadeIn}>
        <Styled.Card>
            <Styled.Container>
                <Styled.ContentContainer>
                    <Styled.SectionTitle>
                        Online <SectionTitleHighlighted>šanon - myPLANN</SectionTitleHighlighted>
                    </Styled.SectionTitle>
                    <Styled.Description lineHeight="xLarge">
                        Každý klient získá svůj „online šanon“, ve kterém má všechny své smlouvy kdykoliv dostupné na
                        jednom místě. Skrze „šanon“ je také informován o všech důležitých datech, které se týkají smluv.
                        Nehrozí proto zmeškání termínu výročí smlouvy, konce fixace, konce smlouvy nebo konce
                        investičního horizontu. <br /> <br /> Aplikace umožňuje i detailní náhled na celou klientovu
                        finanční situaci a na aktuální hodnotu jeho majetku a portfolia.
                    </Styled.Description>
                    <Styled.Link href="https://dsa.myplann.cz/login" target="_blank" rel="noreferrer">
                        <Button>Přejít do klientského centra</Button>
                    </Styled.Link>
                </Styled.ContentContainer>
                <Styled.ImageContainer>
                    <Styled.DesktopImage src={fileDesktopImage} alt="Notebook a modré pozadí" />
                    <Styled.MobileImage src={fileDesktopImageMobile} alt="Notebook a modré pozadí" />
                </Styled.ImageContainer>
            </Styled.Container>
        </Styled.Card>
    </AnimationOnScroll>
);
