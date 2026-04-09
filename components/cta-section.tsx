import { ArrowRight, Sparkles } from "lucide-react";

export function CTASection() {
  return (
    <section id="cta" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/10 via-card to-accent/10 p-12 md:p-16">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2">
            <div className="h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          </div>
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2">
            <div className="h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-2xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-primary" />
              Start your free trial today
            </div>

            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
              Start Monitoring Your Workforce Today
            </h2>

            <p className="mx-auto mt-6 max-w-lg text-lg text-muted-foreground">
              Join 500+ companies using BurnoutEWS to create healthier, more
              productive workplaces. No credit card required.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/50 px-8 py-3 font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-secondary"
              >
                Try Demo
              </a>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              14-day free trial. No setup required. Cancel anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
