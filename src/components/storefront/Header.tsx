"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  Search, 
  ShoppingCart, 
  User, 
  Menu, 
  X, 
  Heart,
  ChevronDown,
  Phone,
  Mail
} from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site.config";
import { storefrontNav } from "@/config/navigation.config";
import { Button } from "@/components/ui";

interface StorefrontHeaderProps {
  cartItemCount?: number;
  user?: {
    name: string | null;
    email: string;
  } | null;
}

export function StorefrontHeader({ cartItemCount = 0, user }: StorefrontHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="hidden bg-gray-900 py-2 text-xs text-gray-300 md:block">
        <div className="container mx-auto flex items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <a href={`tel:${siteConfig.contact.phone}`} className="flex items-center gap-1 hover:text-white">
              <Phone className="h-3 w-3" />
              {siteConfig.contact.phone}
            </a>
            <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-1 hover:text-white">
              <Mail className="h-3 w-3" />
              {siteConfig.contact.email}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span>Free Shipping on Orders Above ₹10,000</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between gap-4 lg:h-20">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 lg:hidden"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600">
                <span className="text-lg font-bold text-white">{siteConfig.shortName}</span>
              </div>
              <span className="hidden text-xl font-bold text-gray-900 dark:text-white sm:block">
                {siteConfig.name}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex lg:items-center lg:gap-8">
              {storefrontNav.map((item) => (
                <div key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 py-2 text-sm font-medium text-gray-700 transition-colors hover:text-amber-600 dark:text-gray-300 dark:hover:text-amber-500"
                  >
                    {item.title}
                    {item.children && <ChevronDown className="h-4 w-4" />}
                  </Link>
                  {item.children && (
                    <div className="invisible absolute left-0 top-full z-50 min-w-[200px] rounded-lg border border-gray-200 bg-white py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100 dark:border-gray-700 dark:bg-gray-800">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-gray-600 hover:bg-amber-50 hover:text-amber-600 dark:text-gray-300 dark:hover:bg-gray-700"
                        >
                          {child.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Search (Desktop) */}
            <div className="hidden flex-1 max-w-md lg:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="search"
                  placeholder="Search for jewelry..."
                  className="w-full rounded-full border border-gray-300 bg-gray-50 py-2.5 pl-10 pr-4 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 dark:border-gray-700 dark:bg-gray-800"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Search (Mobile) */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 lg:hidden"
              >
                <Search className="h-5 w-5" />
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="hidden rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 sm:block"
              >
                <Heart className="h-5 w-5" />
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartItemCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
                    {cartItemCount > 9 ? "9+" : cartItemCount}
                  </span>
                )}
              </Link>

              {/* User */}
              {user ? (
                <Link
                  href="/account"
                  className="hidden items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 sm:flex"
                >
                  <User className="h-5 w-5" />
                  <span className="hidden md:block">{user.name || "Account"}</span>
                </Link>
              ) : (
                <Link href="/login" className="hidden sm:block">
                  <Button variant="gold" size="sm">
                    Sign In
                  </Button>
                </Link>
              )}
            </div>
          </div>

          {/* Mobile Search */}
          {isSearchOpen && (
            <div className="border-t border-gray-200 py-3 dark:border-gray-800 lg:hidden">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="search"
                  placeholder="Search for jewelry..."
                  className="w-full rounded-full border border-gray-300 bg-gray-50 py-2.5 pl-10 pr-4 text-sm focus:border-amber-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800"
                  autoFocus
                />
              </div>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 lg:hidden">
            <nav className="container mx-auto px-4 py-4">
              {storefrontNav.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-3 text-base font-medium text-gray-700 dark:text-gray-300"
                  >
                    {item.title}
                  </Link>
                  {item.children && (
                    <div className="ml-4 border-l border-gray-200 pl-4 dark:border-gray-700">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block py-2 text-sm text-gray-600 dark:text-gray-400"
                        >
                          {child.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {!user && (
                <div className="mt-4 border-t border-gray-200 pt-4 dark:border-gray-700">
                  <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="gold" className="w-full">
                      Sign In
                    </Button>
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
