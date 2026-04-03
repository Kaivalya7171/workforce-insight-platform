import { Activity, LineChart, UserMinus, Lightbulb } from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "Burnout Detection",
    description:
      "AI-powered monitoring identifies early warning signs of employee burnout using behavioral analytics.",
  },
  {
    icon: LineChart,
    title: "Performance Analytics",
    description:
      "Comprehensive dashboards track productivity trends, goal completion rates, and team dynamics.",
  },
  {
    icon: UserMinus,
    title: "Attrition Prediction",
    description:
      "Machine learning models predict flight risk with actionable recommendations for retention.",
  },
  {
    icon: Lightbulb,
    title: "Smart HR Insights",
    description:
      "Get personalized recommendations for team optimization, workload balancing, and career development.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="border-t border-border bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Powerful Features for Modern HR
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to build a healthier, more productive workforce
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 transition-colors group-hover:from-primary/30 group-hover:to-accent/30">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
