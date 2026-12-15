'use client';

import { useTheme } from 'next-themes';
import { useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react';

import { cn } from '@/lib/utils';

import { CheckIcon, MonitorIcon, MoonIcon, SunIcon } from './icons';

export type ThemeMenuLabels = {
  button: string;
  menu: string;
  system: string;
  light: string;
  dark: string;
};

const OPTIONS = [
  { value: 'system', Icon: MonitorIcon },
  { value: 'light', Icon: SunIcon },
  { value: 'dark', Icon: MoonIcon },
] as const;

const subscribeNoop = () => () => {};
const getMountedOnClient = () => true;
const getMountedOnServer = () => false;

/** True after hydration, false during SSR and the hydration render. */
function useMounted() {
  return useSyncExternalStore(subscribeNoop, getMountedOnClient, getMountedOnServer);
}

export function ThemeMenu({ labels }: { labels: ThemeMenuLabels }) {
  const { theme, setTheme } = useTheme();
  // next-themes cannot know the stored theme during SSR, so the trigger icon
  // falls back to "system" until hydration finishes.
  const mounted = useMounted();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onDocumentKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onDocumentKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onDocumentKeyDown);
    };
  }, [open]);

  const current = mounted && theme ? theme : 'system';
  const CurrentIcon = (OPTIONS.find((option) => option.value === current) ?? OPTIONS[0]).Icon;

  function openMenu() {
    setOpen(true);
    const selectedIndex = Math.max(
      0,
      OPTIONS.findIndex((option) => option.value === current),
    );
    // Wait for the menu items to mount before moving focus.
    requestAnimationFrame(() => {
      itemRefs.current[selectedIndex]?.focus();
    });
  }

  function choose(value: string) {
    setTheme(value);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function onMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const count = OPTIONS.length;
    const index = itemRefs.current.findIndex((el) => el === document.activeElement);

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      itemRefs.current[(index + 1 + count) % count]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      itemRefs.current[(index - 1 + count) % count]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      itemRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      itemRefs.current[count - 1]?.focus();
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  }

  function labelFor(value: (typeof OPTIONS)[number]['value']) {
    if (value === 'light') return labels.light;
    if (value === 'dark') return labels.dark;
    return labels.system;
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={labels.button}
        title={labels.button}
        onClick={() => (open ? setOpen(false) : openMenu())}
        className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-container hover:text-foreground"
      >
        <CurrentIcon className="size-[18px]" />
      </button>
      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-label={labels.menu}
          onKeyDown={onMenuKeyDown}
          className="absolute top-full right-0 z-50 mt-2 min-w-40 rounded-xl bg-card p-1.5 text-card-foreground shadow-card ring-1 ring-foreground/5"
        >
          {OPTIONS.map((option, index) => {
            const selected = current === option.value;
            const Icon = option.Icon;
            return (
              <button
                key={option.value}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                tabIndex={-1}
                onClick={() => choose(option.value)}
                className={cn(
                  'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors hover:bg-surface-container focus-visible:bg-surface-container',
                  selected ? 'font-semibold text-foreground' : 'text-muted-foreground',
                )}
              >
                <Icon className="size-4 shrink-0" />
                <span className="flex-1">{labelFor(option.value)}</span>
                {selected ? <CheckIcon className="size-4 shrink-0 text-accent-foreground" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
