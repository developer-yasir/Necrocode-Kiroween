import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NecroCode | Spec-Driven Zombie Code Reviver & Parity Engine (Kiroween 2026)',
  description:
    'Autonomous legacy enterprise code modernization (COBOL, Fortran, C, PHP4, Python 2) powered by Kiro Spec-Driven Development with verified 1:1 logic parity.',
  keywords: [
    'Kiro',
    'Kiroween',
    'Hackathon',
    'Devpost',
    'COBOL Modernization',
    'Legacy Code',
    'Spec-Driven Development',
    'AI Code Reviver',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#040705] text-neutral-100 antialiased selection:bg-emerald-900 selection:text-emerald-100">
        {children}
      </body>
    </html>
  );
}
