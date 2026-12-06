import express, { type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import type { Transporter } from 'nodemailer';
import { type AppConfig, isSmtpConfigured } from './config.js';
import { contactInquirySchema } from './validation.js';
import { createSmtpTransporter, formatInquiryEmail } from './mailer.js';

export interface AppDependencies {
  config: AppConfig;
  transporter?: Transporter;
}

export function createApp({ config, transporter }: AppDependencies) {
  const app = express();
  app.set('trust proxy', 1);

  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin) {
          callback(null, true);
          return;
        }
        if (config.frontendOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error('Origin not allowed by CORS'));
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type'],
    })
  );
  app.use(express.json({ limit: '20kb' }));

  const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      ok: false,
      message:
        'Too many inquiry requests from this connection. Please wait a few minutes or contact us directly via WhatsApp.',
    },
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.status(200).json({
      ok: true,
      service: 'xtreme-law-inquiry-api',
      emailConfigured: Boolean(transporter) || isSmtpConfigured(config),
    });
  });

  app.post('/api/contact', contactLimiter, async (req: Request, res: Response) => {
    const parsed = contactInquirySchema.safeParse(req.body);

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      res.status(400).json({
        ok: false,
        message: 'Please review the highlighted form fields and try again.',
        errors: fieldErrors,
      });
      return;
    }

    // Honeypot check: silently return 200 to bots without sending mail
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      res.status(200).json({
        ok: true,
        message: 'Your inquiry has been received.',
      });
      return;
    }

    const activeTransporter =
      transporter ?? (isSmtpConfigured(config) ? createSmtpTransporter(config) : null);

    if (!activeTransporter || !config.businessEmail) {
      res.status(503).json({
        ok: false,
        message:
          'Email delivery is not configured on the server yet. Please reach out directly via WhatsApp or email while SMTP settings are finalized.',
      });
      return;
    }

    try {
      const { subject, text, html } = formatInquiryEmail(parsed.data);

      await activeTransporter.sendMail({
        from: `"${config.smtp.fromName}" <${config.smtp.fromEmail}>`,
        to: config.businessEmail,
        replyTo: parsed.data.email,
        subject,
        text,
        html,
      });

      res.status(200).json({
        ok: true,
        message:
          'Thank you. Your legal consultation inquiry has been sent to XTREME LAW. Our team will respond via your preferred contact method.',
      });
    } catch (error) {
      console.error('[contact-api] Failed to dispatch inquiry email:', error instanceof Error ? error.message : 'Unknown error');
      res.status(502).json({
        ok: false,
        message:
          'Unable to send your inquiry right now due to an email server error. Please try again shortly or connect via WhatsApp.',
      });
    }
  });

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    if (err.message === 'Origin not allowed by CORS') {
      res.status(403).json({ ok: false, message: 'Request origin is not permitted.' });
      return;
    }
    res.status(500).json({ ok: false, message: 'Unexpected server error.' });
  });

  return app;
}
