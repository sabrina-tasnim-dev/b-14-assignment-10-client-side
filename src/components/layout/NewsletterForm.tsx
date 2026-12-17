"use client";

import { useState, type FormEvent } from "react";
import { SendIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Newsletter signup isn't available yet. Please check back soon.");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <label
        htmlFor="newsletter-email"
        className="text-sm font-medium text-brand-cream"
      >
        Stay updated
      </label>
      <div className="flex gap-2">
        <Input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          aria-describedby={message ? "newsletter-message" : undefined}
          className="h-9 border-brand-cream/25 bg-brand-charcoal/40 text-brand-cream placeholder:text-brand-cream/50 focus-visible:border-brand-orange focus-visible:ring-brand-orange/40"
        />
        <Button
          type="submit"
          size="icon"
          aria-label="Subscribe to the newsletter"
          className="h-9 w-9 shrink-0 bg-brand-orange text-brand-charcoal hover:bg-brand-orange/90"
        >
          <SendIcon />
        </Button>
      </div>
      <p
        id="newsletter-message"
        role="status"
        className="text-xs text-brand-cream/70"
      >
        {message ?? "Event tips, menu ideas and offers. No spam."}
      </p>
    </form>
  );
}
