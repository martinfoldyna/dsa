import { SectionTitle, SectionTitleHighlighted, Carousel, LeftChevron, RightChevron } from 'modules/ui';
import { config } from 'stitches.config';
import { useEmbla } from 'modules/hooks';
import * as Styled from './ClientSatisfaction.styles';
import { ClientCard } from './ClientCard';

const clients = [
    {
        name: 'Rudolf Novák',
        message: 'Vstřícnost a ochota ze strany poradce byla maximální, vše nám bez problému vyřídil.',
    },
    {
        name: 'Iveta Novotná',
        message: 'Vstřícnost a ochota ze strany poradce byla maximální, vše nám bez problému vyřídil.',
    },
    {
        name: 'Rudolf Novák',
        message: 'Již jsme podepsali smlouvu a čekáme na vyřízení, vše proběhlo podle představ. Děkuji!',
    },
    {
        name: 'Rudolf Novák',
        message: 'Vstřícnost a ochota ze strany poradce byla maximální, vše nám bez problému vyřídil.',
    },
    {
        name: 'Iveta Novotná',
        message: 'Vstřícnost a ochota ze strany poradce byla maximální, vše nám bez problému vyřídil.',
    },
    {
        name: 'Rudolf Novák',
        message: 'Již jsme podepsali smlouvu a čekáme na vyřízení, vše proběhlo podle představ. Děkuji!',
    },
];

export const ClientSatisfaction = () => {
    const { emblaRef, scrollTo, selectedIndex } = useEmbla({
        slidesToScroll: 2,
        loop: false,
        align: 'start',
        breakpoints: { [config.media.md]: { loop: true } },
    });

    return (
        <Styled.Section>
            <Styled.ContentContainer>
                <Styled.SectionTitle align="left">
                    Spokojenost <SectionTitleHighlighted>klientů</SectionTitleHighlighted>
                </Styled.SectionTitle>
                <Styled.LeftButton type="secondary" onClick={() => scrollTo(selectedIndex - 1)}>
                    <LeftChevron />
                </Styled.LeftButton>
                <Carousel.Container ref={emblaRef}>
                    <Styled.SliderItemsContainer>
                        {clients.map(({ name, message }, index) => (
                            // TODO: Fix key when we have real references
                            <ClientCard name={name} message={message} key={name + index} />
                        ))}
                    </Styled.SliderItemsContainer>
                </Carousel.Container>
                <Styled.RightButton type="secondary" onClick={() => scrollTo(selectedIndex + 1)}>
                    <RightChevron />
                </Styled.RightButton>
                <Styled.DotsContainer>
                    <Carousel.Dots length={clients.length} selectedIndex={selectedIndex} onClick={scrollTo} />
                </Styled.DotsContainer>
            </Styled.ContentContainer>
        </Styled.Section>
    );
};
