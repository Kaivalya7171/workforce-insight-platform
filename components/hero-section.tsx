import { ArrowRight, Play } from "lucide-react";
import { DashboardPreview } from "./dashboard-preview";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="animate-fade-up opacity-0">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              AI-Powered HR Analytics
            </div>

            <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Predict Employee Burnout{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Before It Happens
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
              AI-powered insights to reduce attrition and improve workforce
              performance. Make data-driven decisions to keep your team healthy
              and productive.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#dashboard"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                View Dashboard
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#cta"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-6 py-3 font-medium text-foreground transition-colors hover:bg-muted"
              >
                <Play className="h-4 w-4" />
                Request Demo
              </a>
            </div>

            <div className="mt-12 flex items-center gap-8">
              <div>
                <p className="text-2xl font-bold text-foreground">94%</p>
                <p className="text-sm text-muted-foreground">
                  Prediction Accuracy
                </p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <p className="text-2xl font-bold text-foreground">40%</p>
                <p className="text-sm text-muted-foreground">
                  Reduced Attrition
                </p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <p className="text-2xl font-bold text-foreground">500+</p>
                <p className="text-sm text-muted-foreground">
                  Companies Trust Us
                </p>
              </div>
            </div>
          </div>

          <div className="animate-fade-up opacity-0 animate-delay-200">
            <DashboardPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
