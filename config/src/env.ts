import dotenv from 'dotenv'
import path from 'path'

dotenv.config({ path: path.resolve(process.cwd(), '.env') })

function readEnv(name: string, required = false): string | undefined {
  const value = process.env[name]
  if (required && !value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value
}

export const config = {
  supabaseUrl: readEnv('SUPABASE_URL', true) || '',
  supabaseAnonKey: readEnv('SUPABASE_ANON_KEY', true) || '',
  supabaseServiceRoleKey: readEnv('SUPABASE_SERVICE_ROLE_KEY', true) || '',
  databaseUrl: readEnv('DATABASE_URL', true) || '',
  jwtSecret: readEnv('JWT_SECRET', true) || '',
  agoraAppId: readEnv('AGORA_APP_ID') || '',
  agoraAppCertificate: readEnv('AGORA_APP_CERTIFICATE') || '',
  stripeSecretKey: readEnv('STRIPE_SECRET_KEY') || '',
  stripeWebhookSecret: readEnv('STRIPE_WEBHOOK_SECRET') || '',
  googleClientId: readEnv('GOOGLE_CLIENT_ID') || '',
  googleClientSecret: readEnv('GOOGLE_CLIENT_SECRET') || '',
  smtpHost: readEnv('SMTP_HOST') || '',
  smtpPort: readEnv('SMTP_PORT') || '',
  smtpUsername: readEnv('SMTP_USERNAME') || '',
  smtpPassword: readEnv('SMTP_PASSWORD') || '',
  fcmServerKey: readEnv('FCM_SERVER_KEY') || '',
  openAiApiKey: readEnv('OPENAI_API_KEY') || '',
  sentryDsn: readEnv('SENTRY_DSN') || '',
  redisUrl: readEnv('REDIS_URL') || '',
}

export function validateConfig() {
  const required = ['SUPABASE_URL', 'SUPABASE_ANON_KEY', 'SUPABASE_SERVICE_ROLE_KEY', 'DATABASE_URL', 'JWT_SECRET'] as const
  const missing = required.filter((key) => !process.env[key])
  if (missing.length) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`)
  }
}

export default config
