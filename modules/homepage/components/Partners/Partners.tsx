import { Carousel } from 'modules/ui';
import * as Styled from './Partners.styles';

import sabServis from 'public/sabServis.png';
import spolak from 'public/spolak.png';
import { PartnerCard } from './PartnerCard';
import { config } from '../../../../stitches.config';
import { advantageItems } from '../../constants';
import React from 'react';
import { useEmbla } from '../../../hooks';

const items = [
    { image: sabServis, alt: 'sab servis logo' },
    { image: spolak, alt: 'spolak logo' },
    { name: 'Ing. Petr Beneš, MBA', role: 'Konzultace v oblasti investic' },
    { name: 'Ing. Jana Šírová', role: 'Konzultace a poradenství v daňové problematice' },
    { name: 'Ing. Hana Vencovská', role: 'Konzultace v oblasti nemovitostí' },
];

export const Partners = () => {
    const { emblaRef, scrollTo, selectedIndex } = useEmbla({
        slidesToScroll: 1,
        align: 'center',
        breakpoints: { [config.media.md]: { active: false } },
    });

    return (
        <Styled.Container>
            <Styled.Title>Externí partneři</Styled.Title>
            <Carousel.Container ref={emblaRef}>
                <Carousel.SliderItemsContainer>
                    {items.map((item, index) => (
                        <Styled.SliderItem key={index}>
                            {item.image ? (
                                <Styled.Image src={item.image} alt={item.alt} />
                            ) : (
                                <PartnerCard name={item.name} role={item.role} />
                            )}
                        </Styled.SliderItem>
                    ))}
                </Carousel.SliderItemsContainer>
            </Carousel.Container>
            <Styled.DotsContainer>
                <Carousel.Dots length={advantageItems.length} selectedIndex={selectedIndex} onClick={scrollTo} />
            </Styled.DotsContainer>
        </Styled.Container>
    );
};
