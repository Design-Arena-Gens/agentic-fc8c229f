import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Why Object-Oriented Programming Matters',
  description:
    'Interactive guide outlining the need for the object-oriented paradigm and how it aligns with modern software complexity.'
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
