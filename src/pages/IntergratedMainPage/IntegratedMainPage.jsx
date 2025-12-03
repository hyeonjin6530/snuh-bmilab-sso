import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Database, Earth, Workflow } from 'lucide-react';

export default function IntegratedMainPage() {
  return (
    <div className="min-h-full w-full bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <img
              src="/snuh-bmi-lab-logo.svg"
              alt="BMI Lab Logo"
              width={115}
              height={30}
              className="bg-transparent"
            />

            {/*<h1 className="text-xl font-bold text-foreground">Data Platform</h1>*/}
          </div>

          <Button variant="outline" asChild>
            <Link to="/">로그아웃</Link>
          </Button>
        </div>
      </header>
      {/* Main */}
      <main className="mx-auto flex min-h-[calc(100vh-60px)] flex-col items-center justify-center px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-balance text-4xl font-bold text-foreground">
              데이터 관리 플랫폼
            </h2>
            <p className="text-pretty text-lg text-muted-foreground">
              원하시는 서비스를 선택해주세요
            </p>
          </div>

          {/* 3 Cards */}
          <div className="grid gap-6 md:grid-cols-3">
            {/* Atlas */}
            <a
              href="http://172.23.100.140/atals/#/home"
              target="_self"
              className="group"
            >
              <Card className="h-full border-border/50 transition-all duration-300 hover:border-primary/50 hover:shadow-lg">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <Earth className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">Atlas</CardTitle>
                  <CardDescription className="text-base">
                    데이터 시각화 및 분석 도구
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    지도 기반의 데이터 탐색과 분석을 제공합니다.
                  </p>
                </CardContent>
              </Card>
            </a>

            {/* Canvas */}
            <a
              href="http://172.23.100.146:6050/"
              target="_self"
              className="group"
            >
              <Card className="h-full border-border/50 transition-all duration-300 hover:border-primary/50 hover:shadow-lg">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <Workflow className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">Canvas</CardTitle>
                  <CardDescription className="text-base">
                    대시보드 및 워크플로우 관리
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    자유로운 레이아웃으로 데이터를 구성하고 관리합니다.
                  </p>
                </CardContent>
              </Card>
            </a>

            {/* Data Center */}
            <a
              href="http://172.23.100.146:9108/"
              target="_self"
              className="group"
            >
              <Card className="h-full border-border/50 transition-all duration-300 hover:border-primary/50 hover:shadow-lg">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <Database className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">Data Center</CardTitle>
                  <CardDescription className="text-base">
                    데이터 저장소 및 관리 센터
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    모든 데이터를 중앙에서 안전하게 관리합니다.
                  </p>
                </CardContent>
              </Card>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
