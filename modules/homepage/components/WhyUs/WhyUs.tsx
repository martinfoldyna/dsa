import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';

import { SectionTitle, SectionTitleHighlighted, Carousel } from 'modules/ui';
import { config } from 'stitches.config';

import { advantageItems } from '../../constants';
import { AdvantageCard } from './AdvantageCard';
import * as Styled from './WhyUs.styles';

export const WhyUs = () => {
    const [selectedIndex, setSelectedIndex] = useState(0);

    const [emblaRef, embla] = useEmblaCarousel({
        slidesToScroll: 1,
        align: 'center',
        breakpoints: { [config.media.md]: { active: false } },
    });

    const onSelect = useCallback(() => {
        if (!embla) return;
        setSelectedIndex(embla.selectedScrollSnap());
    }, [embla]);

    const scrollTo = useCallback((index: number) => embla && embla.scrollTo(index), [embla]);

    useEffect(() => {
        if (!embla) return;
        embla.on('select', onSelect);
    }, [embla, onSelect]);

    return (
        <Styled.Section>
            <Styled.SectionTitle>
                Proč právě <SectionTitleHighlighted>my?</SectionTitleHighlighted>
            </Styled.SectionTitle>
            <Carousel.Container ref={emblaRef}>
                <Styled.SliderItemsContainer>
                    {advantageItems.map(item => (
                        <Styled.SliderItem key={item.title}>
                            <AdvantageCard key={item.title} {...item} />
                        </Styled.SliderItem>
                    ))}
                </Styled.SliderItemsContainer>
            </Carousel.Container>
            <Styled.DotsContainer>
                <Carousel.Dots length={advantageItems.length} selectedIndex={selectedIndex} onClick={scrollTo} />
            </Styled.DotsContainer>
        </Styled.Section>
    );
};
