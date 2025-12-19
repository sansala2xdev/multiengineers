"use client";

import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Services", href: "#services" },
    { name: "Brands", href: "#brands" },
    { name: "Products", href: "#products" },
    { name: "Contact", href: "#location" },
  ];

  return (
   <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 text-gray-800 backdrop-blur-md border-b border-gray-200">
    <div className="section-container px-4 md:px-8"> {/* Add padding */}
        <div className="flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
            <Image
              src="/images/logo.png"
              alt="AutoCare Logo"
              width={200}
              height={150}
              className="h-19 w-auto"
            />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
            <a
                key={link.name}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors font-medium"
            >
                {link.name}
            </a>
            ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4"> {/* removed mr-0 */}
            <a
            href="tel:+1234567890"
            className="flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors"
            >
            <Phone className="w-4 h-4" />
            <span>077 360 9944</span>
            </a>
        </div>

        {/* Mobile Menu Button */}
        <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-foreground"
        >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
        <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
                <a
                key={link.name}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
                >
                {link.name}
                </a>
            ))}
            <a
                href="tel:+1234567890"
                className="flex items-center gap-2 text-primary font-semibold py-2"
            >
                <Phone className="w-4 h-4" />
                <span>(123) 456-7890</span>
            </a>
            </nav>
        </div>
        )}
    </div>
    </header>

  );
};

export default Header;
