import Link from "next/link";
import {
  Instagram,
  Facebook,
  Mail,
  Phone,
  MapPin,
  Heart,
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-text-primary text-white/70">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="h-8 w-8 rounded-full bg-accent" />
              <span className="font-heading text-xl font-semibold text-white">
                Erevents
              </span>
            </Link>
            <p className="font-body text-sm leading-relaxed">
              We plan your dream wedding in Kosovo while you're abroad.
              Every detail, handled with care.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors duration-300 hover:bg-accent"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors duration-300 hover:bg-accent"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-base font-semibold text-white mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-sm transition-colors duration-300 hover:text-accent">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-sm transition-colors duration-300 hover:text-accent">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#portfolio" className="text-sm transition-colors duration-300 hover:text-accent">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-sm transition-colors duration-300 hover:text-accent">
                  About
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-sm transition-colors duration-300 hover:text-accent">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-base font-semibold text-white mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-sm transition-colors duration-300 hover:text-accent">
                  Wedding Planning
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm transition-colors duration-300 hover:text-accent">
                  Venue Selection
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm transition-colors duration-300 hover:text-accent">
                  Photography & Videography
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm transition-colors duration-300 hover:text-accent">
                  Catering
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm transition-colors duration-300 hover:text-accent">
                  Destination Packages
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-base font-semibold text-white mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 text-accent shrink-0" />
                <span className="text-sm">Pristina, Kosovo</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-accent shrink-0" />
                <a href="tel:+38344123456" className="text-sm hover:text-accent transition-colors">
                  +383 44 123 456
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-accent shrink-0" />
                <a href="mailto:hello@erevents.com" className="text-sm hover:text-accent transition-colors">
                  hello@erevents.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-xs">
              &copy; {currentYear} Erevents. All rights reserved.
            </p>
            <p className="flex items-center gap-1 text-xs">
              Crafted with <Heart size={12} className="text-accent mx-1" /> for love
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}