const CaseStudy = () => (
  <section id="example" className="py-20 px-6 bg-muted/50">
    <div className="container mx-auto max-w-4xl">
      <div className="text-center mb-12">
        <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
          Example analysis
        </h2>
        <p className="text-muted-foreground text-lg">
          RAG-augmented support workflow — modeled before deployment.
        </p>
      </div>

      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
          <div className="p-8">
            <h3 className="font-display text-xl text-card-foreground mb-4">Assumptions</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>300,000 support queries per month (10,000/day over 30 days)</li>
              <li>1,200 total input tokens and 400 output tokens per effective request</li>
              <li>Standard pricing preset: $0.001 / 1K input tokens; $0.003 / 1K output tokens</li>
              <li>$0.0005 overhead per effective request</li>
              <li>Assumed revenue: $0.12 per query</li>
              <li>Cache hit rate: 35% compared with no caching</li>
            </ul>
          </div>
          <div className="p-8">
            <h3 className="font-display text-xl text-card-foreground mb-4">Modeled Outcomes</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>Monthly modeled cost without caching: <strong>$870.00</strong></li>
              <li>Monthly modeled cost with 35% caching: <strong>$565.50</strong></li>
              <li>Monthly modeled savings: <strong>$304.50 (35%)</strong></li>
              <li>Annual modeled savings: <strong>$3,654</strong>, assuming constant usage and pricing</li>
              <li>Cost per effective request: <strong>$0.0029</strong> in both scenarios</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border p-8 space-y-4">
          <h3 className="font-display text-xl text-card-foreground">Reproduce the scenario</h3>
          <p className="text-sm text-muted-foreground">Set 10,000 monthly active users, 30 requests per user and $3.60 monthly revenue per user. Set total input tokens to 1,200 (including retrieval and context), output tokens to 400, Standard pricing, overhead to $0.0005, and compare cache hit rates of 0% and 35%. Set growth to zero for the annual comparison.</p>
          <p className="text-sm text-muted-foreground">Effective requests = total requests × (1 − cache hit rate). Modeled cost = effective requests × [(input tokens / 1,000 × input price) + (output tokens / 1,000 × output price) + overhead].</p>
          <p className="text-xs text-muted-foreground">Illustrative simulation, not measured production results or live provider pricing. Fixed infrastructure, cache-serving costs, personnel and other expenses are excluded. The current variable-cost model does not imply a volume-based break-even point under constant per-query pricing.</p>
          <a href="#simulator" className="text-sm text-primary hover:underline">Try these assumptions in the simulator</a>
        </div>
      </div>
    </div>
  </section>
);

export default CaseStudy;
