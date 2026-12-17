import type { ComponentType, SVGProps } from "react";
import { FacebookIcon, InstagramIcon, LinkedInIcon, XIcon } from "@/components/layout/SocialIcons";

export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export type HeroImage = {
  src: string;
  alt: string;
};

export const siteConfig = {
  name: "CaterPro",
  tagline: "Professional catering for every occasion",
  description:
    "CaterPro connects hosts with professional catering teams for weddings, corporate events and celebrations of every size.",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Packages", href: "/packages" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  authLinks: [
    { label: "Login", href: "/login" },
    { label: "Register", href: "/register" },
  ],
  heroImages: [
    {
      src: "/images/buffet-catering-wedding-style-dark-silver-amber_921860-162379.jpg",
      alt: "Elegant wedding catering buffet",
    },
    {
      src: "/images/catering-food-long-table-party_41969-39733.jpg",
      alt: "Long catering table set for a party",
    },
    {
      src: "/images/elevate-your-event-with-our-exquisite-indoor-catering-buffet-feast-senses-delight-your-guests_128650-3965.jpg",
      alt: "Indoor catering buffet spread for a celebratory event",
    },
  ],
  footer: {
    quickLinks: [
      { label: "Home", href: "/" },
      { label: "Packages", href: "/packages" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Login", href: "/login" },
      { label: "Register", href: "/register" },
    ],
    services: [
      { label: "Wedding Catering", href: "/packages" },
      { label: "Corporate Events", href: "/packages" },
      { label: "Birthday & Private Parties", href: "/packages" },
      { label: "Custom Menus", href: "/packages" },
    ],
    contact: {
      email: "hello@caterpro.com",
      phone: "+1 (555) 123-4567",
      address: "123 Catering Lane, Suite 100",
    },
    socials: [
      { label: "Facebook", href: "#", icon: FacebookIcon },
      { label: "Instagram", href: "#", icon: InstagramIcon },
      { label: "X", href: "#", icon: XIcon },
      { label: "LinkedIn", href: "#", icon: LinkedInIcon },
    ] satisfies SocialLink[],
  },
} as const;
