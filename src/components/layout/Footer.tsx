import Link from "next/link";
import { MailIcon, MapPinIcon, PhoneIcon, UtensilsCrossedIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { NewsletterForm } from "./NewsletterForm";

const contactRows = [
  { label: "Email", value: siteConfig.footer.contact.email, href: `mailto:${siteConfig.footer.contact.email}`, icon: MailIcon },
  { label: "Phone", value: siteConfig.footer.contact.phone, href: `tel:${siteConfig.footer.contact.phone.replace(/[^+\d]/g, "")}`, icon: PhoneIcon },
  { label: "Address", value: siteConfig.footer.contact.address, href: "/contact", icon: MapPinIcon },
];

function FooterHeading({ children }: { children: string }) {
  return (
    <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-light">
      {children}
    </h2>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-charcoal text-brand-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="flex flex-col gap-4 lg:col-span-4">
          <Link
            href="/"
            aria-label={`${siteConfig.name} home`}
            className="flex w-fit items-center gap-2 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-brand-orange/60"
          >
            <span
              aria-hidden="true"
              className="flex size-9 items-center justify-center rounded-lg bg-brand-forest text-brand-cream"
            >
              <UtensilsCrossedIcon className="size-5" />
            </span>
            <span className="font-heading text-lg font-semibold tracking-tight">
              Cater<span className="text-brand-orange">Pro</span>
            </span>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-brand-cream/75">
            {siteConfig.description}
          </p>
          <ul className="flex items-center gap-2">
            {siteConfig.footer.socials.map((social) => {
              const Icon = social.icon;
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    className="flex size-9 items-center justify-center rounded-lg border border-brand-cream/20 text-brand-cream/80 transition-colors outline-none hover:border-brand-orange hover:text-brand-orange focus-visible:ring-3 focus-visible:ring-brand-orange/60"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Quick links" className="lg:col-span-2">
          <FooterHeading>Quick Links</FooterHeading>
          <ul className="mt-4 flex flex-col gap-2.5">
            {siteConfig.footer.quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-brand-cream/75 transition-colors outline-none hover:text-brand-light focus-visible:ring-3 focus-visible:ring-brand-orange/60"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="lg:col-span-2">
          <FooterHeading>Services</FooterHeading>
          <ul className="mt-4 flex flex-col gap-2.5">
            {siteConfig.footer.services.map((service) => (
              <li key={service.label}>
                <Link
                  href={service.href}
                  className="text-sm text-brand-cream/75 transition-colors outline-none hover:text-brand-light focus-visible:ring-3 focus-visible:ring-brand-orange/60"
                >
                  {service.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-6 lg:col-span-4">
          <div>
            <FooterHeading>Contact</FooterHeading>
            <ul className="mt-4 flex flex-col gap-3">
              {contactRows.map((row) => {
                const Icon = row.icon;
                return (
                  <li key={row.label} className="flex items-start gap-3 text-sm">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md bg-brand-forest/60 text-brand-light"
                    >
                      <Icon className="size-4" />
                    </span>
                    <span>
                      <span className="block text-xs font-medium uppercase tracking-wide text-brand-cream/60">
                        {row.label}
                      </span>
                      <a
                        href={row.href}
                        className="text-brand-cream/85 transition-colors outline-none hover:text-brand-light focus-visible:ring-3 focus-visible:ring-brand-orange/60"
                      >
                        {row.value}
                      </a>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          <NewsletterForm />
        </div>
      </div>

      <div className="border-t border-brand-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-sm text-brand-cream/65 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
