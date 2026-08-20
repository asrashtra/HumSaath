'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import AppLogo from '@/components/ui/AppLogo';
import { Menu, X, ChevronDown } from 'lucide-react';

const navItems = [
  { label: 'Services', href: '/#services', hasDropdown: true },
  { label: 'Discover', href: '/discover' },
  { label: 'FamilySaath', href: '/#family' },
  { label: 'Safety', href: '/#safety' },
  { label: 'Become a Saathi', href: '/sign-up-login-screen' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = pathname === '/' || pathname === '/home-screen';

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'nav-blur py-3' : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <AppLogo size={36} />
              <div className="flex flex-col">
                <span className="font-display text-xl font-semibold text-foreground tracking-tight leading-none">
                  HumSaath
                </span>
                <span className="text-2xs text-muted-foreground tracking-widest uppercase leading-none mt-0.5 hidden sm:block">
                  Verified Human Network
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems?.map((item) => (
                <Link
                  key={`nav-${item?.label}`}
                  href={item?.href}
                  className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all duration-200"
                >
                  {item?.label}
                  {item?.hasDropdown && <ChevronDown size={14} />}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/sign-up-login-screen"
                className="btn-ghost text-sm py-2 px-4"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up-login-screen"
                className="btn-primary text-sm py-2.5 px-5"
              >
                Find Your Saath
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed top-0 left-0 right-0 z-40 pt-20 pb-6 px-6 nav-blur lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {navItems?.map((item) => (
                <Link
                  key={`mobile-nav-${item?.label}`}
                  href={item?.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-lg text-base font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
                >
                  {item?.label}
                </Link>
              ))}
              <div className="mt-4 flex flex-col gap-3">
                <Link
                  href="/sign-up-login-screen"
                  onClick={() => setMobileOpen(false)}
                  className="btn-secondary w-full justify-center"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up-login-screen"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full justify-center"
                >
                  Find Your Saath
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}