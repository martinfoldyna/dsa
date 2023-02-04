import { Button } from 'modules/ui';
import config from 'config';

import { useContactForm } from '../../../../hooks';
import * as Styled from './ContactForm.styles';

export const ContactForm = () => {
    const { reCaptchaRef, handleSubmit } = useContactForm();

    return (
        <>
            {/*@ts-ignore*/}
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
                        <Styled.ReCAPTCHA
                            size="invisible"
                            sitekey={process.env.NEXT_PUBLIC_SITE_KEY as string}
                            // @ts-ignore
                            ref={reCaptchaRef}
                        />
                    </Styled.ActionContainer>
                </Styled.Form>
            </Styled.Container>
        </>
    );
};
