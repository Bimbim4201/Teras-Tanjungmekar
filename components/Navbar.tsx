'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const navLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/produk', label: 'Produk UMKM' },
  { href: '/mitra', label: 'Mitra Usaha' },
  { href: '/profil-desa', label: 'Profil Desa' },
  { href: '/edukasi', label: 'Edukasi' },
  { href: '/profil-kkn', label: 'KKN 56' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-canvas/85 backdrop-blur-md border-b border-line/80 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-3 group shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <div className="w-9 h-9 rounded-lg overflow-hidden border border-line bg-white shrink-0 transition-transform duration-300 group-hover:scale-105">
            <img
              src="/logo.jpeg"
              alt="Logo Teras Tanjungmekar"
              className="w-full h-full object-cover object-center scale-125"
            />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-base text-ink tracking-tight">
              Teras Tanjungmekar
            </span>
            <span className="hidden sm:inline-block text-[10px] font-semibold tracking-wider uppercase px-1.5 py-0.5 rounded bg-cream-200/80 text-bumi-800">
              KKN 56
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-lg text-[13px] transition-all duration-200 ${
                  isActive
                    ? 'text-primary-700 font-semibold bg-primary-50'
                    : 'text-ink-muted hover:text-ink hover:bg-cream-100/70 font-medium'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Dark Mode & Tombol LOGIN */}
        <div className="hidden md:flex items-center gap-2.5">
          <ThemeToggle />
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold tracking-wider uppercase transition-all duration-200 shadow-xs hover:shadow-sm"
          >
            <span>LOGIN</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
            className="p-2 rounded-lg text-ink-soft hover:bg-cream-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-b border-line px-4 pt-2 pb-4 space-y-1 animate-fade-up">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 font-semibold'
                    : 'text-ink-soft hover:bg-cream-50'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2 mt-2 border-t border-line">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold tracking-wider uppercase"
            >
              <span>LOGIN</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}