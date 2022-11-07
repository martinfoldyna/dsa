import { styled } from 'stitches.config';

import { CarouselDots } from './CarouselDots';

export const Container = styled('div', {
    position: 'relative',
    overflow: 'hidden',
    maxWidth: '100%',

    '&.is-draggable': {
        cursor: 'grab',
    },

    '&.is-dragging': {
        cursor: 'grabbing',
    },
});

export const SliderItemsContainer = styled('div', {
    display: 'flex',
    userSelect: 'none',
    '-webkit-touch-callout': 'none',
    '-khtml-user-select': 'none',
    '-webkit-tap-highlight-color': 'transparent',
});

export const Dots = CarouselDots;
