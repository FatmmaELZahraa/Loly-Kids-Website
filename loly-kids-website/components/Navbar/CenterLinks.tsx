'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Clothes', href: '/clothes' },
  { name: 'About', href: '/about' },
  { name: 'Contact Us', href: '/contact' },
];

export default function CenterLinks() {
  const pathname = usePathname();

  return (
    <div className="hidden md:flex items-center flex-1 justify-center">
      <ul className="flex items-center gap-4 lg:gap-8 text-gray-600 font-medium text-sm">
        {navLinks.map((link) => {
          const isActive =
            link.href === '/'
              ? pathname === '/'
              : pathname === link.href ||
                pathname.startsWith(`${link.href}/`);

          return (
            <li
              key={link.href}
              className={`transition-colors font-serif text-[18px] font-bold ${
                isActive
                  ? 'text-loly-rose'
                  : 'text-gray-600 hover:text-loly-rose'
              }`}
            >
              <Link
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}