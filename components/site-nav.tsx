'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export type SiteNavItem = { href: string; label: string };

function normalizePath(path: string): string {
  if (!path) return '/';
  if (path === '/') return '/';
  return `${path.replace(/\/+$/, '')}/`;
}

export function SiteNav({ items, navLabel }: { items: SiteNavItem[]; navLabel: string }) {
  const pathname = usePathname();
  const current = normalizePath(pathname ?? '/');

  return (
    <nav
      aria-label={navLabel}
      className="no-scrollbar order-last -mx-1 w-full overflow-x-auto lg:order-none lg:mx-0 lg:w-auto lg:flex-1"
    >
      <ul className="flex min-w-max items-center gap-6 px-1 lg:justify-center lg:gap-8">
        {items.map((item) => {
          const active = current === normalizePath(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className="site-nav-link inline-block whitespace-nowrap"
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
