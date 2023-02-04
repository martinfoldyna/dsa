import { FormEvent, useRef } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { toast } from 'react-toastify';
import { ContactResponseData } from 'types';

export const useContactForm = () => {
    const reCaptchaRef = useRef<ReCAPTCHA>();

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();

        try {
            const reCaptchaToken = await reCaptchaRef.current?.executeAsync();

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
                body: JSON.stringify({ email, phone, message, reCaptchaToken }),
            });

            const responseData = (await response.json()) as ContactResponseData;

            reCaptchaRef.current?.reset();

            if (responseData.success) {
                // @ts-ignore
                e.target.reset();
                toast('Zpráva byla odeslána, děkujeme.', { type: 'success' });
            } else {
                toast(`Při odesílání emailu došlo k chybě. ${responseData.message}`, { type: 'error' });
            }
        } catch (err: any) {
            toast(`Při odesílání emailu došlo k chybě.${err.message ? ' ' + err.message : ''}`, { type: 'error' });
        }
    }

    return { reCaptchaRef, handleSubmit };
};
