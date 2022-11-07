import { Header, Footer } from 'modules/layout';

import { HeroSection } from '../HeroSection';
import { WhyUs } from '../WhyUs';
import { Services } from '../Services';

export const Homepage = () => (
    <>
        <Header />
        <main>
            <HeroSection />
            <WhyUs />
            <Services />
        </main>
        <Footer />
    </>
);
