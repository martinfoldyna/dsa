import * as Styled from './Footer.styles';

import { Typography } from 'modules/ui';
import { FooterContact } from './FooterContact';
import Image from 'next/image';
import { FooterCopy } from './FooterCopy';

export const Footer = () => {
    return (
        <Styled.Footer id="contact">
            <Styled.Content>
                <Styled.Header>
                    <Styled.Title>Kontakt</Styled.Title>
                    <Typography fontSize="medium" lineHeight="medium">
                        Dojednejte si první nezávaznou konzultaci zdarma.
                    </Typography>
                </Styled.Header>
                <FooterContact />
                <Styled.TilesContainer>
                    <Styled.MapContainer>
                        <div className="mapouter">
                            <div className="gmap_canvas">
                                {/*<iframe*/}
                                {/*    width="100%"*/}
                                {/*    height="271"*/}
                                {/*    id="gmap_canvas"*/}
                                {/*    src="https://maps.google.com/maps?q=Rumjancevova%20696/3,%2046001%20Liberec&t=&z=13&ie=UTF8&iwloc=&output=embed"*/}
                                {/*    frameBorder="0"*/}
                                {/*    scrolling="no"*/}
                                {/*    marginHeight={0}*/}
                                {/*    marginWidth={0}*/}
                                {/*></iframe>*/}
                                {/*<style>.mapouter{position:relative;text-align:right;height:500px;width:600px;}</style>*/}
                                {/*<style>.gmap_canvas {overflow:hidden;background:none!important;height:500px;width:600px;}</style>*/}
                            </div>
                        </div>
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
