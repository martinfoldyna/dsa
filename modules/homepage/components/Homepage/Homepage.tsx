import { Header, Footer } from 'modules/layout';

import { HeroSection } from '../HeroSection';
import { WhyUs } from '../WhyUs';
import { Services } from '../Services';
import { OnlineFile } from '../OnlineFile';
import { AboutUs } from '../AboutUs';
import { Partners } from '../Partners';
import { ContactUs } from '../ContactUs';
import { ClientSatisfaction } from '../ClientSatisfaction';

export const Homepage = () => (
    <>
        <Header />
        <main>
            <HeroSection />
            <WhyUs />
            <Services />
            <OnlineFile />
            <AboutUs />
            <Partners />
            <ClientSatisfaction />
            <ContactUs />
        </main>
        <Footer />
    </>
);
