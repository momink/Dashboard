import Link from 'next/link';
import NewPasswordForm from '@/components/new-password-form';

export default async function Page(props: {
  searchParams?: Promise<{ token?: string; error?: string }>;
}) {
  const { token, error } = (await props.searchParams) ?? {};

  return (
    <div className="flex min-h-svh w-full flex-col items-center justify-center bg-muted p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        {token && !error ? (
          <NewPasswordForm token={token} />
        ) : (
          <div className="flex flex-col items-center gap-4 text-center">
            <h1 className="text-2xl font-bold">Invalid or expired link</h1>
            <p className="text-muted-foreground">
              This password reset link can&apos;t be used. Please request a new
              one.
            </p>
            <Link href="/password-reset" className="underline">
              Request a new link
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
