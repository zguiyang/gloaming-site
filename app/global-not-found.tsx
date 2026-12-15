import type { Metadata } from 'next';
import Link from 'next/link';

import '@fontsource-variable/noto-sans-sc';
import '@fontsource-variable/noto-serif-sc';
import '@fontsource-variable/source-sans-3';
import '@fontsource-variable/source-serif-4';
import './globals.css';

import { ThemeProvider } from '@/components/theme-provider';
import { buttonPrimary, textLink } from '@/components/ui';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: '页面未找到 · Page not found · Gloaming Reader',
  description: '你访问的页面不存在。The page you are looking for does not exist.',
};

export default function GlobalNotFound() {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <main className="container flex min-h-dvh flex-col justify-center py-20">
            <div className="max-w-xl">
              <p className="font-heading text-7xl leading-none font-bold text-accent-foreground tabular-nums sm:text-8xl">
                404
              </p>
              <h1 className="type-display mt-8 text-[2.25rem] text-balance text-foreground sm:text-[2.75rem]">
                这一页不在书里。
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                你访问的地址不存在，或者已经移动。可以从首页重新开始。
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link href="/" className={buttonPrimary}>
                  返回首页
                </Link>
                <Link href="/en/" className={cn(textLink, 'px-3 text-base')} lang="en">
                  English home
                </Link>
              </div>
            </div>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
