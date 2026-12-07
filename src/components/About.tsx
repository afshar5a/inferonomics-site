const About = () => (
  <section id="about" className="py-20 px-6 bg-muted/50">
    <div className="container mx-auto max-w-3xl">
      <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6 text-center">
        About this project
      </h2>
      <div className="space-y-5 text-muted-foreground leading-relaxed text-center">
        <p>
          Inferonomics is an independent research and computational modeling initiative created by Afshar Sanam as part of Afshar Sanam AI Lab.
        </p>
        <p>
          It explores the relationship between AI systems architecture and economic viability, enabling engineering and product leaders to evaluate inference costs, unit economics, break-even thresholds, and margin resilience before committing to production-scale infrastructure.
        </p>
        <p>
          The simulator connects architectural decisions and usage assumptions with economic outcomes through transparent, deterministic computational models.
        </p>
        <p className="text-foreground"><strong>Creator:</strong> Afshar Sanam<br /><strong>Research initiative:</strong> Afshar Sanam AI Lab</p>
        <div className="flex flex-wrap justify-center gap-5 text-sm">
          <a className="text-primary hover:underline" href="https://afsharsanamailab.com">Research Lab</a>
          <a className="text-primary hover:underline" href="https://github.com/afshar5a/inferonomics">Source Code</a>
        </div>
        <p className="text-sm border-t border-border pt-5 text-muted-foreground/80">
          Inferonomics is developed independently for research and experimentation. Its models are simplified representations intended to support architectural and economic decision-making. No confidential or proprietary employer information is used.
        </p>
      </div>
    </div>
  </section>
);

export default About;
