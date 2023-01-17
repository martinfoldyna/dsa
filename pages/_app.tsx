import type { AppProps } from 'next/app';
import { Poppins } from '@next/font/google';

import 'normalize.css/normalize.css';
import 'mapbox-gl/dist/mapbox-gl.css';
import 'animate.css/animate.min.css';

import { globalStyles } from 'styles/global';

const poppins = Poppins({ weight: '400', subsets: ['latin', 'latin-ext'] });

function MyApp({ Component, pageProps }: AppProps) {
    globalStyles();

    return (
        <main className={poppins.className}>
            <Component {...pageProps} />
        </main>
    );
}

export default MyApp;
