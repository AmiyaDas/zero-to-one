import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { InterviewFlow } from "@/components/interview/interview-flow";

const workflowSteps = [
  "Paste an idea",
  "Answer adaptive questions",
  "Review validation dashboard",
  "Export build-ready artifacts"
];

const highlights = [
  {
    label: "Structured",
    value: "JSON-first AI outputs"
  },
  {
    label: "Focused",
    value: "No chatbot sprawl"
  },
  {
    label: "Demo-ready",
    value: "Visual validation flow"
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden px-6 py-8">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.25),transparent_32rem),linear-gradient(135deg,hsl(var(--background)),hsl(224_51%_7%))]" />

      <section className="mx-auto grid max-w-6xl gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
        <div className="flex flex-col gap-8">
          <Badge>AI Product Validator</Badge>
          <div className="space-y-5">
            <h1 className="max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">
              Turn one startup idea into a build-ready product plan.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
              A demo-first validation platform for founders: adaptive interview,
              specialized analysis, visual dashboard, and exportable artifacts.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {highlights.map((item) => (
              <Card className="p-4" key={item.label}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  {item.label}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{item.value}</p>
              </Card>
            ))}
          </div>
        </div>

        <InterviewFlow />
      </section>

      <section className="mx-auto max-w-6xl pb-14">
        <Card className="grid gap-4 p-5 md:grid-cols-4">
          {workflowSteps.map((step, index) => (
            <div className="rounded-2xl bg-secondary/50 p-4" key={step}>
              <p className="text-sm font-semibold text-primary">0{index + 1}</p>
              <p className="mt-2 font-medium">{step}</p>
            </div>
          ))}
        </Card>
      </section>
    </main>
  );
}
