import nodemailer, { type Transporter } from 'nodemailer';
import type { AppConfig } from './config.js';
import type { ContactInquiryPayload } from './validation.js';

export const INQUIRY_EMAIL_SUBJECT = 'New Legal Inquiry – XTREME LAW';

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatInquiryEmail(inquiry: ContactInquiryPayload, submittedAt = new Date()): {
  subject: string;
  text: string;
  html: string;
} {
  const istTimestamp = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(submittedAt);

  const safe = {
    fullName: escapeHtml(inquiry.fullName),
    mobileNumber: escapeHtml(inquiry.mobileNumber),
    email: escapeHtml(inquiry.email),
    state: escapeHtml(inquiry.state),
    city: escapeHtml(inquiry.city),
    serviceCategory: escapeHtml(inquiry.serviceCategory),
    preferredContactMethod: escapeHtml(inquiry.preferredContactMethod),
    issueDescription: escapeHtml(inquiry.issueDescription).replace(/\n/g, '<br />'),
  };

  const text = [
    'NEW LEGAL INQUIRY – XTREME LAW',
    '==================================================',
    `Submitted At (IST): ${istTimestamp}`,
    '',
    `Full Name:                ${inquiry.fullName}`,
    `Mobile Number:            ${inquiry.mobileNumber}`,
    `Email Address:            ${inquiry.email}`,
    `State:                    ${inquiry.state}`,
    `City:                     ${inquiry.city}`,
    `Legal Service Category:   ${inquiry.serviceCategory}`,
    `Preferred Contact Method: ${inquiry.preferredContactMethod}`,
    'Privacy & Disclaimer:     Acknowledged by visitor',
    '',
    'Brief Description of Legal Issue:',
    '--------------------------------------------------',
    inquiry.issueDescription,
    '--------------------------------------------------',
    '',
    'Source: https://xtreme-law.com/contact-us',
  ].join('\n');

  const html = `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>${INQUIRY_EMAIL_SUBJECT}</title>
    </head>
    <body style="margin:0;padding:0;background-color:#F5F6F8;font-family:Inter,Arial,sans-serif;color:#101C32;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
        <tr>
          <td align="center">
            <table role="presentation" width="640" cellspacing="0" cellpadding="0" style="max-width:640px;width:100%;background-color:#FFFFFF;border:1px solid #E2E6EE;border-radius:6px;overflow:hidden;">
              <tr>
                <td style="background-color:#101C32;padding:28px 32px;border-bottom:3px solid #C6A15B;">
                  <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C6A15B;font-weight:600;margin-bottom:6px;">
                    Client Consultation Request
                  </div>
                  <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:600;color:#FFFFFF;">
                    New Legal Inquiry – XTREME LAW
                  </h1>
                </td>
              </tr>
              <tr>
                <td style="padding:28px 32px;">
                  <p style="margin:0 0 20px 0;font-size:14px;line-height:1.6;color:#475569;">
                    A new consultation inquiry was submitted via <strong>xtreme-law.com</strong> on ${escapeHtml(istTimestamp)} (IST).
                  </p>

                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-bottom:24px;">
                    <tr>
                      <td style="padding:10px 12px;border-bottom:1px solid #E2E6EE;font-size:13px;font-weight:600;color:#64748B;width:210px;">Full Name</td>
                      <td style="padding:10px 12px;border-bottom:1px solid #E2E6EE;font-size:14px;color:#101C32;font-weight:600;">${safe.fullName}</td>
                    </tr>
                    <tr>
                      <td style="padding:10px 12px;border-bottom:1px solid #E2E6EE;font-size:13px;font-weight:600;color:#64748B;">Mobile Number</td>
                      <td style="padding:10px 12px;border-bottom:1px solid #E2E6EE;font-size:14px;color:#101C32;">${safe.mobileNumber}</td>
                    </tr>
                    <tr>
                      <td style="padding:10px 12px;border-bottom:1px solid #E2E6EE;font-size:13px;font-weight:600;color:#64748B;">Email Address</td>
                      <td style="padding:10px 12px;border-bottom:1px solid #E2E6EE;font-size:14px;color:#101C32;">
                        <a href="mailto:${safe.email}" style="color:#101C32;text-decoration:underline;">${safe.email}</a>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:10px 12px;border-bottom:1px solid #E2E6EE;font-size:13px;font-weight:600;color:#64748B;">Region / Location</td>
                      <td style="padding:10px 12px;border-bottom:1px solid #E2E6EE;font-size:14px;color:#101C32;">${safe.city}, ${safe.state}</td>
                    </tr>
                    <tr>
                      <td style="padding:10px 12px;border-bottom:1px solid #E2E6EE;font-size:13px;font-weight:600;color:#64748B;">Legal Service Category</td>
                      <td style="padding:10px 12px;border-bottom:1px solid #E2E6EE;font-size:14px;color:#101C32;font-weight:600;">${safe.serviceCategory}</td>
                    </tr>
                    <tr>
                      <td style="padding:10px 12px;border-bottom:1px solid #E2E6EE;font-size:13px;font-weight:600;color:#64748B;">Preferred Contact Method</td>
                      <td style="padding:10px 12px;border-bottom:1px solid #E2E6EE;font-size:14px;color:#101C32;">${safe.preferredContactMethod}</td>
                    </tr>
                    <tr>
                      <td style="padding:10px 12px;border-bottom:1px solid #E2E6EE;font-size:13px;font-weight:600;color:#64748B;">Privacy Consent</td>
                      <td style="padding:10px 12px;border-bottom:1px solid #E2E6EE;font-size:14px;color:#166534;">Confirmed by visitor</td>
                    </tr>
                  </table>

                  <div style="background-color:#F5F6F8;border-left:3px solid #C6A15B;padding:16px 20px;border-radius:4px;">
                    <div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#64748B;font-weight:600;margin-bottom:8px;">
                      Brief Description of Legal Issue
                    </div>
                    <p style="margin:0;font-size:14px;line-height:1.65;color:#101C32;">
                      ${safe.issueDescription}
                    </p>
                  </div>
                </td>
              </tr>
              <tr>
                <td style="background-color:#F5F6F8;padding:16px 32px;border-top:1px solid #E2E6EE;font-size:12px;color:#64748B;">
                  XTREME LAW – Legal Clarity. Professional Guidance. | Sent via automated inquiry relay (no database storage).
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>`;

  return { subject: INQUIRY_EMAIL_SUBJECT, text, html };
}

export function createSmtpTransporter(config: AppConfig): Transporter {
  return nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.secure,
    auth: {
      user: config.smtp.user,
      pass: config.smtp.pass,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
}
