import test from 'node:test';
import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import type { Transporter } from 'nodemailer';
import { createApp } from '../src/app.js';
import type { AppConfig } from '../src/config.js';
import { escapeHtml, formatInquiryEmail, INQUIRY_EMAIL_SUBJECT } from '../src/mailer.js';

const testConfig: AppConfig = {
  port: 0,
  nodeEnv: 'test',
  frontendOrigins: ['http://localhost:5173'],
  smtp: {
    host: 'smtp.test.local',
    port: 587,
    secure: false,
    user: 'mailer@xtreme-law.com',
    pass: 'secret-token',
    fromName: 'XTREME LAW Website',
    fromEmail: 'no-reply@xtreme-law.com',
  },
  businessEmail: 'consultations@xtreme-law.com',
};

const validPayload = {
  fullName: 'Aarav Sharma',
  mobileNumber: '+91 98765 43210',
  email: 'aarav.sharma@example.org',
  state: 'Chandigarh',
  city: 'Chandigarh',
  serviceCategory: 'Civil & Property Law',
  issueDescription: 'Seeking consultation regarding a family property partition deed in Chandigarh.',
  preferredContactMethod: 'Phone Call',
  privacyConsent: true,
};

test('escapeHtml neutralizes HTML injection characters', () => {
  assert.equal(escapeHtml('<script>alert("xss")</script>'), '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;');
});

test('formatInquiryEmail sets required subject and includes all fields', () => {
  const result = formatInquiryEmail({ ...validPayload, preferredContactMethod: 'Phone Call', website: '' });
  assert.equal(result.subject, 'New Legal Inquiry – XTREME LAW');
  assert.equal(INQUIRY_EMAIL_SUBJECT, 'New Legal Inquiry – XTREME LAW');
  assert.match(result.text, /Aarav Sharma/);
  assert.match(result.text, /Civil & Property Law/);
  assert.match(result.html, /Aarav Sharma/);
  assert.match(result.html, /Phone Call/);
});

test('POST /api/contact validates required fields and dispatches email with exact subject', async () => {
  const sentMessages: Array<Record<string, unknown>> = [];
  const mockTransporter = {
    async sendMail(mail: Record<string, unknown>) {
      sentMessages.push(mail);
      return { messageId: 'mock-id-1' };
    },
  } as unknown as Transporter;

  const app = createApp({ config: testConfig, transporter: mockTransporter });
  const server = app.listen(0);

  try {
    const { port } = server.address() as AddressInfo;
    const baseUrl = `http://127.0.0.1:${port}`;

    // Invalid submission should fail with 400
    const badRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...validPayload, privacyConsent: false }),
    });
    assert.equal(badRes.status, 400);
    const badBody = (await badRes.json()) as { ok: boolean; errors: Record<string, string> };
    assert.equal(badBody.ok, false);
    assert.ok(badBody.errors.privacyConsent);

    // Honeypot submission should not send mail
    const botRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...validPayload, website: 'http://spam.example' }),
    });
    assert.equal(botRes.status, 200);
    assert.equal(sentMessages.length, 0);

    // Valid submission sends email
    const okRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validPayload),
    });
    assert.equal(okRes.status, 200);
    const okBody = (await okRes.json()) as { ok: boolean };
    assert.equal(okBody.ok, true);
    assert.equal(sentMessages.length, 1);
    assert.equal(sentMessages[0].subject, 'New Legal Inquiry – XTREME LAW');
    assert.equal(sentMessages[0].to, 'consultations@xtreme-law.com');
    assert.equal(sentMessages[0].replyTo, 'aarav.sharma@example.org');
  } finally {
    server.close();
  }
});
