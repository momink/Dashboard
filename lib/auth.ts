import { betterAuth } from 'better-auth';
import { nextCookies } from 'better-auth/next-js';
import { sendEmail } from '@/lib/email';
import { PostgresJSDialect } from 'kysely-postgres-js';
import { sql } from '@/lib/db';

export const auth = betterAuth({
  database: {
    dialect: new PostgresJSDialect({ postgres: sql }),
    type: 'postgres',
  },
  // Lets server actions set/clear the session cookie. Keep this last in `plugins`.
  plugins: [nextCookies()],
  emailAndPassword: {
    enabled: true,
    resetPasswordTokenExpiresIn: 15 * 60, // 15 minutes
    revokeSessionsOnPasswordReset: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url }) => {
      void sendEmail({
        to: user.email,
        subject: 'Reset your password',
        text: 'Click the link to reset your password: ' + url,
      });
    },
    onPasswordReset: async ({ user }) => {
      console.log(`Password for user ${user.email} has been reset`);
    },
    onExistingUserSignUp: async ({ user }) => {
      void sendEmail({
        to: user.email,
        subject: 'Sign-up attempt with your email',
        text: 'Someone tried to create an account using your email address. If this was you, try signing in instead. If not, you can safely ignore this email.',
      });
    },
  },
  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      void sendEmail({
        to: user.email,
        subject: 'Verify your email address',
        text: `Click the link to verify your email: ${url}`,
      });
    },
  },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
  },
});
