import { SyntheticEvent } from 'react';
import { Button } from 'modules/ui';
import * as Styled from './ContactForm.styles';

export const ContactForm = () => {
    function handleSubmit(e: SyntheticEvent) {
        e.preventDefault();

        const target = e.target as typeof e.target & {
            email: { value: string };
            phone: { value: string };
            message: { value: string };
        };

        const email = target.email.value;
        const phone = target.phone.value;
        const message = target.message.value;

        console.log({ email, phone, message });
    }

    return (
        <Styled.Container>
            <Styled.SmallText>* Povinné</Styled.SmallText>
            <Styled.Form onSubmit={handleSubmit}>
                <Styled.FormContent>
                    <Styled.Input type="email" name="email" placeholder="Email" />
                    <Styled.Input type="tel" name="phone" placeholder="Telefon" />
                    <Styled.Textarea name="message" placeholder="Vaše zpráva*" required />
                </Styled.FormContent>
                <Styled.ActionContainer>
                    <Styled.CheckboxLabel>
                        <Styled.Checkmark />
                        <Styled.Checkbox type="checkbox" />
                        Odesláním formuláře souhlasím se zpracováním osobních údajů.
                    </Styled.CheckboxLabel>
                    <Button>Odeslat zprávu</Button>
                </Styled.ActionContainer>
            </Styled.Form>
        </Styled.Container>
    );
};
