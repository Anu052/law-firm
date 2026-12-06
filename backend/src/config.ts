import 'dotenv/config';

export interface AppConfig {
  port: number;
  nodeEnv: string;
  frontendOrigins: string[];
  smtp: {
    host: string;
    port: number;
    secure: boolean;
    user: string;
    pass: string;
    fromName: string;
    fromEmail: string;
  };
  businessEmail: string;
}

export function loadConfig(): AppConfig {
  const port = Number(process.env.PORT || 5050);
  const rawOrigins = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';
  const frontendOrigins = rawOrigins
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  return {
    port: Number.isFinite(port) && port > 0 ? port : 5000,
    nodeEnv: process.env.NODE_ENV || 'development',
    frontendOrigins,
    smtp: {
      host: (process.env.SMTP_HOST || '').trim(),
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      user: (process.env.SMTP_USER || '').trim(),
      pass: process.env.SMTP_PASS || '',
      fromName: (process.env.SMTP_FROM_NAME || 'XTREME LAW Website').trim(),
      fromEmail: (process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER || 'no-reply@xtreme-law.com').trim(),
    },
    businessEmail: (process.env.BUSINESS_EMAIL || '').trim(),
  };
}

export function isSmtpConfigured(config: AppConfig): boolean {
  return Boolean(
    config.smtp.host &&
      config.smtp.user &&
      config.smtp.pass &&
      config.businessEmail &&
      !config.smtp.host.includes('example.com')
  );
}
