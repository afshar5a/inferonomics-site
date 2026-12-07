const Footer = () => (
  <footer id="contact" className="py-16 px-6 border-t border-border">
    <div className="container mx-auto max-w-3xl text-center">
      <h2 className="font-display text-2xl md:text-3xl text-foreground mb-4">
        Discuss a scenario or share feedback
      </h2>
      <p className="text-muted-foreground mb-6">
        Have a use case you'd like to model, or thoughts on the approach? Reach out.
      </p>
      <a
        href="mailto:afshar.sanam@alumni.lse.ac.uk"
        className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity"
      >
        Get in Touch
      </a>
      <div className="mt-12 pt-8 border-t border-border">
        <p className="text-sm text-muted-foreground mb-2">An independent research initiative by Afshar Sanam AI Lab.</p>
        <p className="text-sm text-muted-foreground mb-4">Created by Afshar Sanam.</p>
        <div className="flex flex-wrap justify-center gap-5 text-sm mb-4">
          <a className="text-primary hover:underline" href="https://afsharsanamailab.com">Research Lab</a>
          <a className="text-primary hover:underline" href="https://github.com/afshar5a/inferonomics">GitHub</a>
          <a className="text-primary hover:underline" href="mailto:afshar.sanam@alumni.lse.ac.uk">Contact</a>
        </div>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Afshar Sanam. Inferonomics.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
