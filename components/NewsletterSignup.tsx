import { Button } from "@/components/Button";

export function NewsletterSignup() {
  return (
    <section className="bg-brown py-16 text-cream">
      <div className="container-page grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-center">
        <div>
          <p className="eyebrow text-sand">Private releases</p>
          <h2 className="serif-display mt-3 text-4xl font-semibold">Be the first to know.</h2>
          <p className="mt-4 max-w-lg leading-7 text-cream/75">
            Get early access to limited alpaca collections, artisan stories and private releases.
          </p>
        </div>
        <form className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <label className="sr-only" htmlFor="newsletter-email">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="Email address"
            className="min-h-12 rounded-md border border-cream/20 bg-cream px-4 text-charcoal"
          />
          <Button type="submit" variant="light">
            Sign Up
          </Button>
        </form>
      </div>
    </section>
  );
}
