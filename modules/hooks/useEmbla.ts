import type { EmblaOptionsType } from 'embla-carousel/components/Options';
import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';

export const useEmbla = (options: EmblaOptionsType) => {
    const [selectedIndex, setSelectedIndex] = useState(0);

    const [emblaRef, embla] = useEmblaCarousel(options);

    const onSelect = useCallback(() => {
        if (!embla) return;
        setSelectedIndex(embla.selectedScrollSnap());
    }, [embla]);

    const scrollTo = useCallback((index: number) => embla && embla.scrollTo(index), [embla]);

    useEffect(() => {
        if (!embla) return;
        embla.on('select', onSelect);
    }, [embla, onSelect]);

    return { selectedIndex, emblaRef, scrollTo };
};
