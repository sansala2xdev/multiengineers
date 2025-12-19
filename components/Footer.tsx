"use client";

import { contactInfo } from "@/data/contact";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import Image from "next/image";

const socialIcons: { [key: string]: any } = {
  facebook: Facebook,
  instagram: Instagram,
  twitter: Twitter,
  youtube: Youtube
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#hero" },
    { name: "Services", href: "#services" },
    { name: "Brands", href: "#brands" },
    { name: "Products", href: "#products" },
    { name: "Contact", href: "#location" }
  ];

  const serviceLinks = [
    "Engine Repair",
    "Oil Change",
    "Brake Service",
    "Body Repair",
    "Full Service",
    "Detailing"
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="mb-1">
              <Image
                src="/images/logo.png"
                alt="Multi Engineers Logo"
                width={200}
                height={100}
                className="h-19 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-gray-400 mb-4">
              Your trusted partner for all vehicle repair and maintenance needs. Quality service, genuine parts, and expert technicians.
            </p>
            <div className="flex space-x-4">
              {contactInfo.social.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="hover:text-blue-400 transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3">
              <p className="text-gray-400">
                {contactInfo.address.street}
                <br />
                {contactInfo.address.district}
                <br />
                {contactInfo.address.cityStateZip}
              </p>
              <p>
                <a
                  href={`tel:${contactInfo.contact.phone.replace(/[^0-9]/g, "")}`}
                  className="hover:text-blue-400 transition-colors"
                >
                  {contactInfo.contact.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${contactInfo.contact.email}`}
                  className="hover:text-blue-400 transition-colors"
                >
                  {contactInfo.contact.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {currentYear} MultiEngineers. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="hover:text-blue-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-blue-400 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
