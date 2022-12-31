import { SectionTitleHighlighted, Typography } from 'modules/ui';

import * as Styled from './ContactUs.styles';
import { ContactForm } from './ContactForm';
import config from 'config';

export const ContactUs = () => (
    <Styled.Container>
        <ContactForm />
        <Styled.ContentContainer>
            <Styled.SectionTitle align="left">
                Zanechte nám <SectionTitleHighlighted>zprávu</SectionTitleHighlighted>, rádi vám odpovíme
            </Styled.SectionTitle>
            <Typography lineHeight="medium" id={config.sections.contact}>
                Dojednejte si první nezávaznou konzultaci zdarma. Vyplňte formulář a my se vám ozveme.
            </Typography>
        </Styled.ContentContainer>
    </Styled.Container>
);
