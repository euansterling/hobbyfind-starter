import type { Metadata } from 'next';
import Header from '@/components/Header';
import './globals.css';
import Providers from './providers';

export const metadata: Metadata = {
  title: 'HobbyFind-Starter | 나에게 맞는 취미 탐색',
  description:
    '운동형, 지능형, 예술형 세 가지 카테고리로 18가지 취미를 한눈에 탐색해보세요.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <Providers>
          <Header />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
