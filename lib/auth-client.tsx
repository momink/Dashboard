import { createAuthClient } from 'better-auth/react';

// No baseURL needed: the auth API is served from the same origin (/api/auth).
export const authClient = createAuthClient();

export const { signIn, signUp, signOut, useSession } = authClient;
