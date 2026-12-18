'use server';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { sql } from '@/lib/db';
import { auth } from '@/lib/auth';
import { requireSession } from '@/lib/session';

const FormSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  amount: z.coerce.number(),
  status: z.enum(['pending', 'paid']),
  date: z.string(),
});

const CreateInvoice = FormSchema.omit({ id: true, date: true });

const SignUp = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8),
  confirmPassword: z.string().min(8),
});

const SignIn = SignUp.omit({ name: true, confirmPassword: true });
const ResetPassword = SignUp.omit({
  name: true,
  password: true,
  confirmPassword: true,
});

// #region forgot password
export async function passwordReset(
  _prevState: { message?: string; success?: boolean } | undefined,
  formData: FormData,
) {
  const parsed = ResetPassword.safeParse({
    email: formData.get('email'),
  });
  if (!parsed.success) {
    return {
      message: 'Failed to parse email - Please retry.',
    };
  }

  try {
    await auth.api.requestPasswordReset({
      body: { email: parsed.data.email, redirectTo: '/reset-password' },
    });
  } catch (error) {
    console.error(error);
    return { message: 'Something went wrong. Please try again.' };
  }

  // Same answer whether or not the email has an account, so it can't be probed.
  return {
    success: true,
    message:
      'If an account exists for that email, a password reset link has been sent.',
  };
}
// #endregion

// #region  new password
const NewPassword = z.object({
  token: z.string().min(1),
  password: z.string().min(8),
  confirmPassword: z.string().min(8),
});

export async function resetPassword(
  _prevState: { message?: string } | undefined,
  formData: FormData,
) {
  const parsed = NewPassword.safeParse({
    token: formData.get('token'),
    password: formData.get('password'),
    confirmPassword: formData.get('confirm-password'),
  });
  if (!parsed.success) {
    return { message: 'Password must be at least 8 characters.' };
  }

  const { token, password, confirmPassword } = parsed.data;
  if (password !== confirmPassword) {
    return { message: 'Passwords do not match.' };
  }

  try {
    await auth.api.resetPassword({ body: { newPassword: password, token } });
  } catch (error) {
    console.error(error);
    return {
      message:
        'This reset link is invalid or has expired. Please request a new one.',
    };
  }

  redirect('/login');
}
// #endregion
// #region Logout user
export async function logout() {
  try {
    await auth.api.signOut({ headers: await headers() });
  } catch (error) {
    console.error(error);
  }

  redirect('/login');
}

// #endregion

// #region login user
export async function login(
  _prevState: { message?: string } | undefined,
  formData: FormData,
) {
  const parsed = SignIn.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!parsed.success) {
    return {
      message: 'Failed to Login - Please retry.',
    };
  }

  const { email, password } = parsed.data;

  try {
    await auth.api.signInEmail({
      body: { email, password, rememberMe: true, callbackURL: '/dashboard' },
    });
  } catch (error) {
    console.error(error);
    return {
      message: error instanceof Error ? error.message : 'Failed to login.',
    };
  }

  redirect('/dashboard');
}
// #endregion

// #region Create user account
export async function createAccount(
  _prevState: { message?: string } | undefined,
  formData: FormData,
) {
  console.log('In create account');
  const parsed = SignUp.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
    confirmPassword: formData.get('confirm-password'),
  });

  if (!parsed.success) {
    return {
      message:
        'Please enter a name, a valid email, and a password of at least 8 characters.',
    };
  }

  const { name, email, password, confirmPassword } = parsed.data;

  if (password !== confirmPassword) {
    return { message: 'Passwords do not match.' };
  }

  try {
    await auth.api.signUpEmail({
      body: { name, email, password, callbackURL: '/dashboard' },
    });
  } catch (error) {
    console.error(error);
    return {
      message:
        error instanceof Error ? error.message : 'Failed to create account.',
    };
  }

  // redirect() throws internally, so it must stay outside the try/catch.
  redirect('/dashboard');
}
// #endregion

// #region DB insert create invoice
export async function createInvoice(formData: FormData) {
  await requireSession();
  const { customerId, amount, status } = CreateInvoice.parse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });

  const amountInCents = amount * 100;
  const date = new Date().toISOString().split('T')[0];
  try {
    await sql`
    INSERT INTO invoices (customer_id, amount, status, date)
    VALUES (${customerId}, ${amountInCents}, ${status}, ${date})
  `;
  } catch (error) {
    console.log(error);
    throw new Error('Database error: Failed to create invoice');
  }

  revalidatePath('dashboard/invoices');
  redirect('/dashboard/invoices');
}
// #endregion

// #region DB update invoice
export async function updateInvoice(id: string, formData: FormData) {
  await requireSession();
  const { customerId, amount, status } = CreateInvoice.parse({
    customerId: formData.get('customerId'),
    amount: formData.get('amount'),
    status: formData.get('status'),
  });
  const amountInCents = amount * 100;
  const date = new Date().toISOString().split('T')[0];
  try {
    await sql`update Invoices set customer_id = ${customerId}, amount = ${amountInCents}, status = ${status} where id = ${id}`;
  } catch (error) {
    console.log(error);
    throw new Error('Database error: Failed to update the record');
  }

  revalidatePath('dashboard/invoices');
  redirect('/dashboard/invoices');
}
// #endregion

// #region DB delete invoice
export async function deleteInvoice(id: string) {
  await requireSession();
  throw new Error('Simulated Failure for testing only');
  await sql`delete from invoices where id=${id}`;
  revalidatePath('dashboard/invoices');
}
// #endregion
