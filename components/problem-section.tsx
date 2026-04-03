import { Flame, UserX, Eye } from "lucide-react";

const problems = [
  {
    icon: Flame,
    title: "High Burnout Rates",
    description:
      "Employee burnout costs companies billions annually in lost productivity and healthcare expenses.",
  },
  {
    icon: UserX,
    title: "Unexpected Resignations",
    description:
      "Top performers leave without warning, disrupting projects and team dynamics.",
  },
  {
    icon: Eye,
    title: "Lack of Performance Visibility",
    description:
      "Managers struggle to identify promotion-ready employees and those needing support.",
  },
];

export function ProblemSection() {
  return (
    <section className="border-t border-border bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Why Companies Struggle
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Traditional HR approaches fail to address these critical challenges
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group relative rounded-xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-red-500/10">
                <problem.icon className="h-6 w-6 text-red-500" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">
                {problem.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
