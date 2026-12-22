import type { ReactNode } from 'react';
import { ThemeProvider } from 'next-themes';
import '../globals.css';
import './admin.css';

export const metadata = {
  title: { default: 'Admin · VibePlaybook', template: '%s · VibePlaybook' },
  robots: { index: false, follow: false },
};

export default function AdminRoot({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="cms">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
