import React from 'react';
import ResetPasswordForm from '@/components/password-reset-form';

const ResetPassword = () => {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <ResetPasswordForm />
      </div>
    </div>
  );
};

export default ResetPassword;
