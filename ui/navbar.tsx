'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeSwitch from './theme-switch';

const LINKS = [
  { text: 'Home', href: '/' },
  { text: 'Writing', href: '/writing' },
  { text: 'Work', href: '/work' }
];

function Navbar() {
  const pathname = usePathname();

  return (
    <header className="hidden sm:block app-max-w py-6">
      <nav className="flex items-center justify-between text-sm">
        <div className="flex gap-6">
          {LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.text}
                href={link.href}
                className={`transition-colors duration-200 ${
                  isActive
                    ? 'text-primary'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {link.text}
              </Link>
            );
          })}
        </div>
        <ThemeSwitch />
      </nav>
    </header>
  );
}

function MobileMenu() {
  const pathname = usePathname();

  return (
    <div className="sm:hidden">
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-4 bg-white/80 dark:bg-black/80 backdrop-blur-sm">
        <span className="text-sm font-medium">Saifur</span>
        <ThemeSwitch />
      </header>
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around px-4 py-3 bg-white/80 dark:bg-black/80 backdrop-blur-sm border-t border-neutral-200 dark:border-neutral-800">
        {LINKS.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.text}
              href={item.href}
              className={`text-xs transition-colors ${
                isActive ? 'text-primary' : 'text-secondary'
              }`}
            >
              {item.text}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export default function NavMenu() {
  return (
    <>
      <MobileMenu />
      <Navbar />
    </>
  );
}
