'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Wand2, Repeat, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AlchemyIcon } from './icons';

const navLinks = [
  { href: '/', label: 'Generator', icon: Wand2 },
  { href: '/repurpose', label: 'Repurposer', icon: Repeat },
  { href: '/persona', label: 'Persona', icon: Users },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <AlchemyIcon className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block">
              Content Alchemy
            </span>
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'transition-colors hover:text-foreground/80 flex items-center gap-2',
                  pathname === href ? 'text-foreground font-semibold' : 'text-foreground/60'
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
