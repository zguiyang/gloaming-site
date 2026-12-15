import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import '@fontsource-variable/noto-sans-sc';
import '@fontsource-variable/noto-serif-sc';
import '@fontsource-variable/source-sans-3';
import '@fontsource-variable/source-serif-4';
import '../globals.css';

import { RootShell } from '@/components/root-shell';
import { SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'Gloaming Reader',
  creator: 'zguiyang',
  authors: [{ name: 'zguiyang', url: 'https://github.com/zguiyang' }],
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fff8f5' },
    { media: '(prefers-color-scheme: dark)', color: '#1c1816' },
  ],
};

export default function EnRootLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
