'use client';

import { cn } from 'cn';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { resetPassword } from '@/app/lib/actions';

export default function NewPasswordForm({
  token,
  className,
  ...props
}: React.ComponentProps<'div'> & { token: string }) {
  const [state, formAction, isPending] = useActionState(
    resetPassword,
    undefined,
  );
  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="flex justify-center p-0">
          <form action={formAction} className="w-full max-w-sm p-6 md:p-8">
            <input type="hidden" name="token" value={token} />
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Choose a new password</h1>
                <p className="text-balance text-muted-foreground">
                  Must be at least 8 characters long.
                </p>
              </div>
              <Field>
                <FieldLabel htmlFor="password">New password</FieldLabel>
                <Input
                  id="password"
                  type="password"
                  name="password"
                  minLength={8}
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="confirm-password">
                  Confirm password
                </FieldLabel>
                <Input
                  id="confirm-password"
                  type="password"
                  name="confirm-password"
                  minLength={8}
                  required
                />
              </Field>
              <Field>
                {state?.message && (
                  <p role="alert" className="text-sm text-destructive">
                    {state.message}
                  </p>
                )}
                <Button type="submit" disabled={isPending}>
                  {isPending ? 'Saving...' : 'Reset password'}
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
