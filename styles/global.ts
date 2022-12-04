import { globalCss } from '../stitches.config';

export const globalStyles = globalCss({
    html: {
        scrollBehavior: 'smooth',
    },
    body: {
        fontFamily: '$primary',
        overflowX: 'hidden',
    },
    a: {
        textDecoration: 'none',
    },
    main: {
        overflowX: 'hidden',
    },
});
