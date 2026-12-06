import { loadConfig, isSmtpConfigured } from './config.js';
import { createApp } from './app.js';

const config = loadConfig();
const app = createApp({ config });

app.listen(config.port, '0.0.0.0', () => {
  console.log(`XTREME LAW inquiry backend listening on 0.0.0.0:${config.port} (${config.nodeEnv})`);
  if (!isSmtpConfigured(config)) {
    console.warn(
      'Warning: SMTP credentials or BUSINESS_EMAIL are not configured. Update backend/.env before production use.'
    );
  }
});
