// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';
import type { Options } from 'nodemailer/lib/mailer';
import * as process from 'process';

import { ContactResponseData } from 'types';

type RequestData = {
    email: string;
    phone: string;
    message: string;
    reCaptchaToken: string;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse<ContactResponseData>) {
    try {
        const data = req.body as RequestData;

        const secretKey = process.env.SECRET_KEY;

        const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `secret=${secretKey}&response=${data.reCaptchaToken}`,
            method: 'POST',
        });
        const reCaptchaData = await response.json();

        if (!reCaptchaData.success) return res.status(403).send({ success: false, message: 'Not verified' });

        const transporter = nodemailer.createTransport({
            // @ts-ignore
            host: process.env.NODE_MAILER_SMTP,
            port: process.env.NODE_MAILER_PORT,
            auth: {
                user: process.env.NODE_MAILER_USER,
                pass: process.env.NODE_MAILER_PASSWORD,
            },
            secure: false,
        });

        const mailData: Options = {
            from: { name: process.env.NODE_FROM_NAME as string, address: process.env.NODE_FROM_ADDRESS as string },
            to: process.env.NODE_RECIPIENT_EMAIL,
            replyTo: data.email,
            subject: `Nová zpráva od ${data.email}`,
            text: data.message,
        };

        await transporter.sendMail(mailData);

        res.status(200).json({ success: true });
    } catch (err: Error | any) {
        console.log(err);
        res.status(err.status ?? 500).send({ success: false, message: err.message });
    }
}
