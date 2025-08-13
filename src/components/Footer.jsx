import React from "react";

// Komponen kecil untuk judul kolom agar tidak menulis ulang class
const FooterColumnTitle = ({ children }) => (
  <h4 className="font-semibold text-brand-dark-blue mb-4">{children}</h4>
);

// Komponen kecil untuk link agar tidak menulis ulang class
const FooterLink = ({ href, children }) => (
  <li>
    <a
      href={href}
      className="text-brand-gray hover:text-brand-dark-blue transition-colors"
    >
      {children}
    </a>
  </li>
);

const Footer = () => {
  return (
    <footer className="mt-24 border-t border-gray-200 pt-16 pb-8">
      <div className="px-[150px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Kolom 1: Logo & Tagline */}
          <div>
            <a href="#" className="text-2xl font-medium">
              <span className="text-brand-blue">Stay</span>
              <span className="text-brand-dark-blue">cation</span>
            </a>
            <p className="text-brand-gray mt-3 text-sm">
              We kaboom your beauty holiday instantly and memorable
            </p>
          </div>

          {/* Kolom 2: For Beginners */}
          <div>
            <FooterColumnTitle>For Beginners</FooterColumnTitle>
            <ul className="space-y-3">
              <FooterLink href="#">New Account</FooterLink>
              <FooterLink href="#">Start Booking a Room</FooterLink>
              <FooterLink href="#">Use Payments</FooterLink>
            </ul>
          </div>

          {/* Kolom 3: Explore Us */}
          <div>
            <FooterColumnTitle>Explore Us</FooterColumnTitle>
            <ul className="space-y-3">
              <FooterLink href="#">About</FooterLink>
              <FooterLink href="#">Privacy Policy</FooterLink>
              <FooterLink href="#">Terms & Conditions</FooterLink>
            </ul>
          </div>

          {/* Kolom 4: Connect Us */}
          <div>
            <FooterColumnTitle>Connect Us</FooterColumnTitle>
            <ul className="space-y-3 text-brand-gray">
              <li>support@staycation.id</li>
              <li>021-8732-3819</li>
              <li>Staycation, Jakarta Pusat</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 text-center text-brand-gray text-sm">
          Copyright 2025 All rights reserved Staycation
        </div>
      </div>
    </footer>
  );
};

export default Footer;
