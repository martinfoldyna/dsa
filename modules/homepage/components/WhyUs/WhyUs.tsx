import React from 'react';

import { SectionTitleHighlighted, Carousel } from 'modules/ui';
import { config } from 'stitches.config';

import { advantageItems } from '../../constants';
import { AdvantageCard } from './AdvantageCard';
import * as Styled from './WhyUs.styles';
import { useEmbla } from '../../../hooks';

export const WhyUs = () => {
    const { emblaRef, scrollTo, selectedIndex } = useEmbla({
        slidesToScroll: 1,
        align: 'center',
        breakpoints: { [config.media.md]: { active: false } },
    });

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
