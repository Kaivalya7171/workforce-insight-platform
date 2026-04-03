import { Database, Cpu, Zap } from "lucide-react";

const steps = [
  {
    icon: Database,
    step: "01",
    title: "Collect Employee Data",
    description:
      "Securely integrate with your existing HR systems, communication tools, and productivity platforms.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Analyzes Patterns",
    description:
      "Our machine learning models process data to identify trends, anomalies, and risk factors in real-time.",
  },
  {
    icon: Zap,
    step: "03",
    title: "Get Actionable Insights",
    description:
      "Receive personalized recommendations and alerts to take proactive steps before issues escalate.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Get started in minutes with our simple three-step process
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute top-24 left-0 right-0 hidden h-0.5 bg-gradient-to-r from-transparent via-border to-transparent lg:block" />

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-border bg-card shadow-lg">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="mb-2 text-sm font-medium text-primary">
                  Step {step.step}
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mx-auto max-w-xs text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
