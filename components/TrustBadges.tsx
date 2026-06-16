const badges = [
  "Secure checkout",
  "Worldwide shipping",
  "Responsible sourcing",
  "Small-batch production",
  "Natural alpaca fiber",
  "Easy support"
];

export function TrustBadges() {
  return (
    <section className="bg-ivory py-12">
      <div className="container-page grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {badges.map((badge) => (
          <div key={badge} className="rounded-md border border-soft bg-cream p-5 text-center">
            <span className="mx-auto mb-3 block h-8 w-8 rounded-full border border-clay" />
            <p className="text-sm font-semibold text-brown">{badge}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
