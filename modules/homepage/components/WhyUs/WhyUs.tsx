import React from 'react';
import { AnimationOnScroll } from 'react-animation-on-scroll';

import { SectionTitleHighlighted, Carousel } from 'modules/ui';
import { config as stitchesConfig } from 'stitches.config';
import config from 'config';

import { advantageItems } from '../../constants';
import { AdvantageCard } from './AdvantageCard';
import * as Styled from './WhyUs.styles';
import { useEmbla } from '../../../hooks';

export const WhyUs = () => {
    const { emblaRef, scrollTo, selectedIndex } = useEmbla({
        slidesToScroll: 1,
        align: 'center',

        breakpoints: {
            [stitchesConfig.media.md]: {
                align: 'start',
                containScroll: 'trimSnaps',
            },
            [stitchesConfig.media.lg]: {
                active: false,
            },
        },
    });

    return (
        <Styled.Section id={config.sections.ourWork}>
            <Styled.SectionTitle>
                Proč právě <SectionTitleHighlighted>my?</SectionTitleHighlighted>
            </Styled.SectionTitle>
            <AnimationOnScroll animateIn="animate__fadeIn">
                <Styled.Container ref={emblaRef}>
                    <Styled.SliderItemsContainer>
                        {advantageItems.map(item => (
                            <Styled.SliderItem key={item.title}>
                                <AdvantageCard key={item.title} {...item} />
                            </Styled.SliderItem>
                        ))}
                    </Styled.SliderItemsContainer>
                </Styled.Container>
                <Styled.DotsContainer>
                    <Carousel.Dots length={advantageItems.length} selectedIndex={selectedIndex} onClick={scrollTo} />
                </Styled.DotsContainer>
            </AnimationOnScroll>
        </Styled.Section>
    );
};
