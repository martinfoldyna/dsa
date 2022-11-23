import * as Styled from './Footer.styles';

import { Typography } from 'modules/ui';
import { FooterContact } from './FooterContact';
import Image from 'next/image';
import { FooterCopy } from './FooterCopy';
import { Map } from './Map';

export const Footer = () => {
    return (
        <Styled.Footer id="contact">
            <Styled.Content>
                <Styled.Header>
                    <Styled.Title>Kontakt</Styled.Title>
                </Styled.Header>
                <FooterContact />
                <Styled.TilesContainer>
                    <Styled.MapContainer>
                        <Map />
                    </Styled.MapContainer>
                    <Styled.ImageContainer>
                        <Image src="/building.png" alt="Rumjancevova 696/3, 46001 Liberec" fill />
                    </Styled.ImageContainer>
                </Styled.TilesContainer>
            </Styled.Content>
            <FooterCopy />
        </Styled.Footer>
    );
};
