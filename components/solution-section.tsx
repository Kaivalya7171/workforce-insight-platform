import { Brain, BarChart3, Award, ArrowRight } from "lucide-react";

const solutions = [
  {
    icon: Brain,
    title: "Burnout Prediction",
    description:
      "Our AI analyzes work patterns, communication signals, and engagement metrics to identify employees at risk before burnout occurs.",
  },
  {
    icon: BarChart3,
    title: "Performance Tracking",
    description:
      "Real-time dashboards show individual and team performance trends, helping managers make informed decisions.",
  },
  {
    icon: Award,
    title: "Promotion Insights",
    description:
      "Data-driven recommendations help identify high-potential employees ready for advancement opportunities.",
  },
];

export function SolutionSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Our Solution
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              BurnoutEWS combines advanced AI with intuitive interfaces to give
              you complete visibility into workforce health.
            </p>

            <div className="mt-10 space-y-8">
              {solutions.map((solution, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <solution.icon className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {solution.title}
                    </h3>
                    <p className="mt-1 text-muted-foreground">
                      {solution.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#features"
              className="mt-8 inline-flex items-center gap-2 text-primary hover:underline"
            >
              Explore all features
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 blur-2xl" />
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-xl border border-border bg-card p-6">
                  <p className="text-3xl font-bold text-foreground">94%</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Prediction Accuracy
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-card p-6">
                  <p className="text-3xl font-bold text-primary">2.5x</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Faster Issue Detection
                  </p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-xl border border-border bg-card p-6">
                  <p className="text-3xl font-bold text-foreground">40%</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Reduced Attrition
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-card p-6">
                  <p className="text-3xl font-bold text-accent">$2.1M</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Avg. Annual Savings
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
