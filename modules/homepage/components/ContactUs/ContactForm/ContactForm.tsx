import { FormEvent } from 'react';

import { Button } from 'modules/ui';
import config from 'config';

import * as Styled from './ContactForm.styles';

export const ContactForm = () => {
    async function handleSubmit(e: FormEvent) {
        e.preventDefault();

        const target = e.target as typeof e.target & {
            email: { value: string };
            phone: { value: string };
            message: { value: string };
        };

        const email = target.email.value;
        const phone = target.phone.value;
        const message = target.message.value;

        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                Accept: 'application/json, text/plain, */*',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, phone, message }),
        });

        // @ts-ignore
        e.target.reset();
    }

    return (
        <Styled.Container>
            <Styled.SmallText>* Povinné</Styled.SmallText>
            <Styled.Form onSubmit={handleSubmit}>
                <Styled.FormContent>
                    <Styled.Input type="email" name="email" placeholder="Email*" />
                    <Styled.Input type="tel" name="phone" autoComplete="tel" placeholder="Telefon" />
                    <Styled.Textarea name="message" autoComplete="off" placeholder="Vaše zpráva*" required />
                </Styled.FormContent>
                <Styled.ActionContainer>
                    <Styled.FormItem>
                        {/* TODO: Add checked checkbox style */}
                        <Styled.CheckboxLabel htmlFor="consent">
                            <Styled.Checkmark />
                            <Styled.Checkbox type="checkbox" id="consent" required />
                            <span>
                                Odesláním formuláře souhlasím se zpracováním{' '}
                                <Styled.Link href={config.routes.termsAndConditions}>osobních údajů</Styled.Link>.
                            </span>
                        </Styled.CheckboxLabel>
                    </Styled.FormItem>
                    <Button>Odeslat zprávu</Button>
                </Styled.ActionContainer>
            </Styled.Form>
        </Styled.Container>
    );
};
