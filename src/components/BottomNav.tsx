'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, Search, CalendarPlus, MessageCircle, User } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const navItems = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Discover', href: '/discover', icon: Search },
  { label: 'Book', href: '/booking-screen', icon: CalendarPlus, isPrimary: true },
  { label: 'Messages', href: '/messages', icon: MessageCircle },
  { label: 'Profile', href: '/sign-up-login-screen', icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bottom-nav-blur px-4 pb-safe-area-inset-bottom">
      <div className="flex items-center justify-around py-2">
        {navItems?.map((item) => {
          const Icon = item?.icon;
          const isActive = pathname === item?.href || (item?.href !== '/' && pathname?.startsWith(item?.href));

          if (item?.isPrimary) {
            return (
              <Link key={`bottom-nav-${item?.label}`} href={item?.href} className="relative -mt-6">
                <motion.div
                  whileTap={{ scale: 0.92 }}
                  className="w-14 h-14 rounded-full btn-primary flex items-center justify-center shadow-gold"
                >
                  <Icon size={22} strokeWidth={2.5} className="text-background" />
                </motion.div>
                <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-2xs text-primary font-semibold whitespace-nowrap">
                  {item?.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={`bottom-nav-${item?.label}`}
              href={item?.href}
              className="flex flex-col items-center gap-1 py-1 px-3 min-w-[56px]"
            >
              <motion.div whileTap={{ scale: 0.88 }}>
                <Icon
                  size={22}
                  strokeWidth={isActive ? 2.5 : 1.8}
                  className={`transition-colors duration-200 ${
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  }`}
                />
              </motion.div>
              <span
                className={`text-2xs font-medium transition-colors duration-200 ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                {item?.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-indicator"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}