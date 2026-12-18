import 'server-only';
import nodemailer from 'nodemailer';
import { getSiteUrl } from '@/lib/site';
import { signupMail, signupMailSettings } from './signup-mail';

// Tells the operators by email that someone has applied, so nobody has to keep checking the
// members screen. It never holds up or breaks the sign-up: without the settings it does nothing,
// and a failure is only logged.
export async function notifyNewApplicant(): Promise<void> {
  const settings = signupMailSettings(process.env);
  if (!settings) return;
  const mail = signupMail({ siteUrl: getSiteUrl(), at: new Date() });
  try {
    await nodemailer
      .createTransport({
        service: 'gmail',
        auth: { user: settings.user, pass: settings.password },
      })
      .sendMail({ from: `RISE CREW <${settings.user}>`, to: settings.to, ...mail });
  } catch (error) {
    // The message says what went wrong with the mail, not who signed up.
    console.error('Could not send the sign-up notice:', (error as Error).message);
  }
}
