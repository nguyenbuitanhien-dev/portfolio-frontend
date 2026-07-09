import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nguyễn Bùi Tấn Hiển | Fullstack Developer Portfolio',
  description: 'Personal portfolio website of Nguyễn Bùi Tấn Hiển - Fullstack Developer. Showcasing software engineering projects, education, and achievements.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
