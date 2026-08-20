import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import { Shield, Phone, Mail, MapPin } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const footerLinks = {
  Services: [
    { label: 'Social Companion', href: '/home-screen' },
    { label: 'FamilySaath', href: '/home-screen' },
    { label: 'Saath Kar Do', href: '/home-screen' },
    { label: 'Local Help', href: '/home-screen' },
    { label: 'GharSaath', href: '/home-screen' },
    { label: 'Mera Saathi', href: '/home-screen' },
  ],
  Company: [
    { label: 'About HumSaath', href: '/home-screen' },
    { label: 'Become a Saathi', href: '/sign-up-login-screen' },
    { label: 'Safety Center', href: '/home-screen' },
    { label: 'Careers', href: '/home-screen' },
    { label: 'Press', href: '/home-screen' },
  ],
  Support: [
    { label: 'Help Center', href: '/home-screen' },
    { label: 'Contact Us', href: '/home-screen' },
    { label: 'Report an Issue', href: '/home-screen' },
    { label: 'Cancellation Policy', href: '/home-screen' },
    { label: 'Refund Policy', href: '/home-screen' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/home-screen' },
    { label: 'Terms of Service', href: '/home-screen' },
    { label: 'Safety Guidelines', href: '/home-screen' },
    { label: 'Cookie Policy', href: '/home-screen' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border/50 bg-secondary/30">
      {/* Main Footer */}
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <AppLogo size={36} />
              <span className="font-display text-xl font-semibold text-foreground">HumSaath</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-xs">
              Sometimes, You Just Need Someone. India&apos;s verified human network for companionship, care and assistance.
            </p>
            <div className="flex items-center gap-2 mb-3">
              <Shield size={15} className="text-primary flex-shrink-0" />
              <span className="text-xs text-muted-foreground">Safety-first. Every Saathi verified.</span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <Phone size={15} className="text-primary flex-shrink-0" />
              <span className="text-xs text-muted-foreground">+91 1800-HUM-SAATH</span>
            </div>
            <div className="flex items-center gap-2 mb-6">
              <Mail size={15} className="text-primary flex-shrink-0" />
              <span className="text-xs text-muted-foreground">support@humsaath.in</span>
            </div>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[Icon]?.map((Icon, i) => (
                <a
                  key={`social-${i}`}
                  href="/home-screen"
                  className="w-9 h-9 rounded-lg bg-muted border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks)?.map(([category, links]) => (
            <div key={`footer-col-${category}`}>
              <h4 className="text-sm font-600 text-foreground mb-4 font-semibold">{category}</h4>
              <ul className="space-y-2.5">
                {links?.map((link) => (
                  <li key={`footer-link-${link?.label}`}>
                    <Link
                      href={link?.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      {link?.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/30">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              © 2026 HumSaath Technologies Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <MapPin size={12} className="text-primary" />
              <span className="text-xs text-muted-foreground">Bengaluru, Mumbai, Delhi, Hyderabad, Pune</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}