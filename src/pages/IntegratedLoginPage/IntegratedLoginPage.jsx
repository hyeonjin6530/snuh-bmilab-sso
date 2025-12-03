import React from 'react';
import { LoginForm } from '@/pages/IntegratedLoginPage/_components/login-form.jsx';
import MainHeader from '@/components/header/main-header.jsx';

export default function IntegratedLoginPage() {
  return (
    <div className="min-h-full w-full bg-gradient-to-b from-blue-50 to-white">
      <MainHeader />
      <div className="flex min-h-[calc(100vh-60px)] w-full items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <h1 className="text-balance text-3xl font-bold text-foreground">
              로그인
            </h1>
            {/*<p className="mt-2 text-muted-foreground">계정 정보를 입력해주세요</p>*/}
          </div>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
