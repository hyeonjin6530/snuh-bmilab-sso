import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Cookies from 'js-cookie';

export default function MainHeader() {
  const location = useLocation();

  // 현재 경로가 "/"일 때만 로그아웃 버튼을 보여줌
  const showLogout = location.pathname === '/main';

  const handleLogout = () => {
    // 쿠키 삭제
    Cookies.remove('token');
    Cookies.remove('userId');
    Cookies.remove('name');
    Cookies.remove('role');

    // 필요하면 아래의 코드를 사용하여 전체 쿠키 삭제해도 됨
    // Object.keys(Cookies.get()).forEach((cookie) => Cookies.remove(cookie));

    // 로그인 페이지로 이동
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-10 border-b border-border/50 bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <img
            src="/assets/snuh-bmi-lab-logo.svg"
            alt="BMI Lab Logo"
            width={115}
            height={30}
            className="bg-transparent"
          />
        </div>

        {showLogout && (
          <Button variant="outline" onClick={handleLogout}>
            로그아웃
          </Button>
        )}
      </div>
    </header>
  );
}
