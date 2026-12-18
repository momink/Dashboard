import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';

/** Redirects to /dashboard if the user already has a valid session (for /login, /signup). */
export async function redirectIfAuthenticated() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) redirect('/dashboard');
}

/** Returns the current session, or redirects to /login if there isn't a valid one. */
export async function requireSession() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect('/login');
  return session;
}
