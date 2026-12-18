import { describe, expect, it } from 'vitest';
import { signupMail, signupMailSettings } from '@/lib/notify/signup-mail';

describe('the sign-up notice', () => {
  it('goes to every address listed, and needs the sender and its password', () => {
    expect(
      signupMailSettings({
        SIGNUP_MAIL_USER: 'club@example.com',
        SIGNUP_MAIL_PASSWORD: 'abcd efgh ijkl mnop',
        SIGNUP_MAIL_TO: 'club@example.com, lead@example.com ,',
      }),
    ).toEqual({
      user: 'club@example.com',
      password: 'abcdefghijklmnop',
      to: ['club@example.com', 'lead@example.com'],
    });
    expect(
      signupMailSettings({ SIGNUP_MAIL_USER: 'club@example.com', SIGNUP_MAIL_TO: 'a@example.com' }),
    ).toBeNull();
    expect(
      signupMailSettings({ SIGNUP_MAIL_USER: 'a@example.com', SIGNUP_MAIL_PASSWORD: 'x' }),
    ).toBeNull();
  });

  it('links to the waiting applicants and says when, in Korean time', () => {
    const mail = signupMail({
      siteUrl: new URL('https://rise-crew-web.vercel.app'),
      at: new Date('2026-12-18T15:30:00Z'),
    });
    expect(mail.text).toContain('https://rise-crew-web.vercel.app/ko/admin/members?role=applicant');
    expect(mail.text).toContain('12. 19.');
  });
});
