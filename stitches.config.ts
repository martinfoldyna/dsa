import { createStitches } from '@stitches/react';

export const { styled, css, globalCss, keyframes, getCssText, theme, createTheme, config } = createStitches({
    theme: {
        colors: {
            text: '#111111',
            secondaryText: '#4A4A4A',
            dialogBackdrop: '#000000CC',
            blueDarken: '#002365',
            blue: '#012B7B',
            blueSecondary: '#3E6ABD',
            blueGradient: '#04328B',
            fadedBlue: '#E7ECF8CC',
            fadedBlueBackground: '#EEF4FF',
            fadedBlueBorder: '#ECF0F9',
            lightBlueBorder: '#CADBFD',
            white: '#FFFFFF',
            white20: '#FFFFFF33',
            separator: '#F0F0F0',
            tertiary: '#F8F8F899',
            formPlaceholderText: '#A4A4A4',
            checkboxBorder: '#E0E0E0',
            dialogBorder: '#EEEEEE',
            heroSubTitleText: '#5A5A5A',
            lightBlueGradient: 'linear-gradient(261.28deg, #FFFFFF -12.42%, #FBFDFF 11.35%, #EDF3FF 70.49%)',
            lightTealGradient: 'linear-gradient(261.94deg, #FFFFFF -93.75%, #EDF3FF 49.14%)',
        },
        fonts: {
            primary: 'Poppins, sans-serif',
        },
        sizes: {
            mobileContentWidth: '347px',
            maxContentWidth: '1041px',
            dialogTabletHeight: '500px',
        },
        space: {
            mobileContentSidePadding: '0 1.5rem',
        },
        zIndices: {
            modal: 15,
        },
    },
    media: {
        sm: '(min-width: 640px)',
        md: '(min-width: 768px)',
        lg: '(min-width: 1024px)',
    },
});
