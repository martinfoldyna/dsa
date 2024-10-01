import { AnimationOnScroll } from 'react-animation-on-scroll';

import { Button, OrderedList, ThreeDimension } from 'modules/ui';
import config from 'config';

import * as Styled from './RealEstateLists.styles';

const sections = [
    {
        title: 'Nákup nemovitostí',
        items: [
            { title: 'Konzultace výběru vhodné nemovitosti' },
            { title: 'Komunikace s realitním agentem a bankou' },
            { title: 'Vyřízení veškeré administrativy spojené s koupí a převodem nemovitosti' },
            { title: 'Výběr vhodného financování, vyřízení hypotéčního úvěru' },
            { title: 'Pomoc při výběru vhodného dodavatele pro rekonstrukci nebo výstavbu nemovitosti' },
        ],
    },
    {
        title: 'Prodej nemovitosti',
        items: [
            { title: 'Stanovení strategie a ceny' },
            {
                title: 'Příprava prezentace nemovitosti',
                buttonHref: 'https://my.matterport.com/show/?m=Qe9De1WcSm6',
            },
            { title: 'Samotná prezentace a komunikace se zájemci' },
            { title: 'Smluvní dokumentace' },
            { title: 'Vyřízení potřebné administrativy' },
        ],
    },
];

export const RealEstateLists = () => (
    <AnimationOnScroll animateIn={config.animations.fadeIn}>
        <Styled.Container>
            {sections.map(section => (
                <div key={section.title}>
                    <Styled.TitleContainer>
                        <Styled.SectionTitle>S čím pomáháme</Styled.SectionTitle>
                        <Styled.TitlePill>{section.title}</Styled.TitlePill>
                    </Styled.TitleContainer>
                    <OrderedList.List>
                        {section.items.map((item, index) => (
                            <OrderedList.ListItem key={`${section.title}_${index}`}>
                                {item.title}
                                {item.buttonHref && (
                                    <Styled.LinkContainer>
                                        <a href={item.buttonHref} target="_blank" rel="noreferrer">
                                            <Button type="outline" icon={<ThreeDimension />}>
                                                Vzorová 3D prohlídka
                                            </Button>
                                        </a>
                                    </Styled.LinkContainer>
                                )}
                            </OrderedList.ListItem>
                        ))}
                    </OrderedList.List>
                </div>
            ))}
        </Styled.Container>
    </AnimationOnScroll>
);
