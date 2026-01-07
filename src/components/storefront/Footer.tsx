import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { footerNav } from "@/config/navigation.config";

export function StorefrontFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600">
                <span className="text-lg font-bold text-white">{siteConfig.shortName}</span>
              </div>
              <span className="text-xl font-bold text-white">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 text-sm text-gray-400">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="rounded-full bg-gray-800 p-2 hover:bg-amber-500 hover:text-white">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-full bg-gray-800 p-2 hover:bg-amber-500 hover:text-white">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-full bg-gray-800 p-2 hover:bg-amber-500 hover:text-white">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-full bg-gray-800 p-2 hover:bg-amber-500 hover:text-white">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              {footerNav.shop.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-amber-400">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Customer Service</h3>
            <ul className="space-y-2">
              {footerNav.support.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-amber-400">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 shrink-0 text-amber-500" />
                <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-amber-400">
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 shrink-0 text-amber-500" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-amber-400">
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 py-8 md:flex-row">
          <div>
            <h3 className="text-lg font-semibold text-white">Subscribe to Our Newsletter</h3>
            <p className="mt-1 text-sm text-gray-400">
              Be the first to know about new collections and exclusive offers
            </p>
          </div>
          <form className="flex w-full max-w-md gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-lg border border-gray-700 bg-gray-800 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            />
            <button
              type="submit"
              className="rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 px-6 py-2.5 text-sm font-semibold text-white hover:from-amber-600 hover:to-yellow-600"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 text-center text-sm text-gray-400 md:flex-row md:text-left">
          <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-amber-400">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-amber-400">Terms of Service</Link>
            <Link href="/shipping" className="hover:text-amber-400">Shipping Info</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
