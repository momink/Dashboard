import React from 'react';
import { redirectIfAuthenticated } from '@/lib/session';

const AuthLayout = async ({ children }: { children: React.ReactNode }) => {
  await redirectIfAuthenticated();

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      {children}
    </div>
  );
};

export default AuthLayout;
