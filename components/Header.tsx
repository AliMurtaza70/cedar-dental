"use client";
import Link from "next/link";
import { useState } from "react";

const links = [
  { url: "/services", tag: "Services" },
  { url: "/doctors", tag: "Doctors" },
  { url: "/about", tag: "About" },
  { url: "/contact", tag: "Contact" },
];

const bookStyle = "rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="bg-white px-4 py-4 text-slate-900 md:px-18">
      <div className="flex items-center justify-between">
        <Link href="/" onClick={closeMenu} className="text-xl font-bold">
          Cedar Dental
        </Link>

        <nav className="hidden gap-7 md:flex">
          {links.map((link) => (
            <Link key={link.url} href={link.url} className="hover:text-blue-700">
              {link.tag}
            </Link>
          ))}
        </nav>

        <Link href="/booking" className={`hidden md:block ${bookStyle}`}>
          Book a visit
        </Link>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-xl border border-blue-200 px-5 py-3 font-semibold md:hidden"
        >
          {isMenuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {isMenuOpen && (
        <nav className="mt-4 flex flex-col md:hidden">
          {links.map((link) => (
            <Link
              key={link.url}
              href={link.url}
              onClick={closeMenu}
              className="border-b border-slate-200 py-4 text-lg font-semibold"
            >
              {link.tag}
            </Link>
          ))}
          <Link href="/booking" onClick={closeMenu} className={`mt-4 text-center ${bookStyle}`}>
            Book a visit
          </Link>
        </nav>
      )}
    </header>
  );
}