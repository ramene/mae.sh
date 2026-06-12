import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'mae — local-first writing intelligence, CLI-shaped, verum-signed',
  description:
    'mae is the local-first writing CLI. Voice-fingerprint extraction, dynamic redaction-at-rest, signed publish pipelines. Composes with verum for custody. Composes with appmaestro for the visual surface.',
  metadataBase: new URL('https://mae.sh'),
  openGraph: {
    title: 'mae',
    description: 'Local-first writing intelligence, CLI-shaped, verum-signed.',
    url: 'https://mae.sh',
    siteName: 'mae',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'mae',
    description: 'Local-first writing intelligence, CLI-shaped, verum-signed.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
