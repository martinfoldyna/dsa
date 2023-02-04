import type { AppProps } from 'next/app';
import { Poppins } from '@next/font/google';

import 'normalize.css/normalize.css';
import 'mapbox-gl/dist/mapbox-gl.css';
import 'animate.css/animate.min.css';
import 'react-toastify/dist/ReactToastify.css';

import { globalStyles } from 'styles/global';
import Head from 'next/head';
import React from 'react';
import { ToastContainer } from 'react-toastify';

const poppins = Poppins({ weight: '400', subsets: ['latin', 'latin-ext'] });

function MyApp({ Component, pageProps }: AppProps) {
    globalStyles();

    return (
        <>
            <Head>
                <title>Dlouhodobá správa aktiv</title>
            </Head>
            <main className={poppins.className}>
                <Component {...pageProps} />
            </main>
            <ToastContainer />
        </>
    );
}

export default MyApp;
