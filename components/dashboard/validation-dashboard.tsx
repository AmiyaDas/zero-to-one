import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArtifactExportPanel } from "@/components/dashboard/artifact-export-panel";
import type { ScoreBreakdown, ValidationReport } from "@/lib/ai/schemas";

const scoreLabels: Record<keyof ScoreBreakdown, string> = {
  market: "Market",
  customer: "Customer",
  business: "Business",
  technical: "Technical",
  ux: "UX",
  risk: "Risk"
};

export function ValidationDashboard({ report }: { report: ValidationReport }) {
  return (
    <section className="space-y-5" aria-label="Validation dashboard">
      <OverviewSection report={report} />
      <ScoresSection scores={report.scores} />
      <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        <CompetitorsSection report={report} />
        <MvpSection report={report} />
      </div>
      <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        <RoadmapSection report={report} />
        <ArchitectureSection report={report} />
      </div>
      <ArtifactExportPanel report={report} />
    </section>
  );
}

function OverviewSection({ report }: { report: ValidationReport }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Badge>Overview</Badge>
            <h3 className="mt-4 text-2xl font-semibold">Validation score</h3>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
              {report.summary}
            </p>
          </div>
          <div className="rounded-3xl bg-primary/10 px-6 py-5 text-center">
            <p className="text-5xl font-semibold text-primary">{report.score}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {Math.round(report.confidence * 100)}% confidence
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-3">
        <ListPanel title="Assumptions" items={report.assumptions} />
        <ListPanel title="Top Risks" items={report.risks} />
        <ListPanel title="Next Experiments" items={report.nextExperiments} />
      </CardContent>
    </Card>
  );
}

function ScoresSection({ scores }: { scores: ScoreBreakdown }) {
  return (
    <Card>
      <CardHeader>
        <Badge>Scores</Badge>
        <h3 className="text-2xl font-semibold">Agent confidence breakdown</h3>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(scores).map(([key, value]) => (
          <div className="rounded-2xl bg-secondary/50 p-4" key={key}>
            <div className="flex items-center justify-between">
              <p className="font-medium">{scoreLabels[key as keyof ScoreBreakdown]}</p>
              <p className="text-sm text-muted-foreground">{value}/100</p>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-background">
              <div className="h-full rounded-full bg-primary" style={{ width: `${value}%` }} />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function CompetitorsSection({ report }: { report: ValidationReport }) {
  return (
    <Card>
      <CardHeader>
        <Badge>Competitors</Badge>
        <h3 className="text-2xl font-semibold">Competitive landscape</h3>
        <p className="text-sm text-muted-foreground">{report.competitor.positioning}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {report.competitor.competitors.map((competitor) => (
          <div className="rounded-2xl bg-secondary/50 p-4" key={competitor.name}>
            <div className="flex items-center justify-between gap-3">
              <h4 className="font-semibold">{competitor.name}</h4>
              <span className="rounded-full bg-background px-3 py-1 text-xs text-muted-foreground">
                {competitor.type}
              </span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              <span className="text-foreground">Strength:</span> {competitor.strength}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              <span className="text-foreground">Weakness:</span> {competitor.weakness}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function MvpSection({ report }: { report: ValidationReport }) {
  return (
    <Card>
      <CardHeader>
        <Badge>MVP</Badge>
        <h3 className="text-2xl font-semibold">Smallest credible product</h3>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2">
        <ListPanel title="Features" items={report.ux.mvpFeatures} />
        <ListPanel title="User Flow" items={report.ux.userFlow} />
        <ListPanel title="Customer Jobs" items={report.customer.jobsToBeDone} />
        <ListPanel title="Success Metrics" items={report.business.successMetrics} />
      </CardContent>
    </Card>
  );
}

function RoadmapSection({ report }: { report: ValidationReport }) {
  return (
    <Card>
      <CardHeader>
        <Badge>Roadmap</Badge>
        <h3 className="text-2xl font-semibold">Validation-first plan</h3>
      </CardHeader>
      <CardContent className="space-y-4">
        {report.roadmap.map((item) => (
          <div className="rounded-2xl bg-secondary/50 p-4" key={item.phase}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {item.phase}
            </p>
            <h4 className="mt-2 font-semibold">{item.goal}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {item.deliverables.map((deliverable) => (
                <li key={deliverable}>• {deliverable}</li>
              ))}
            </ul>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function ArchitectureSection({ report }: { report: ValidationReport }) {
  return (
    <Card>
      <CardHeader>
        <Badge>Architecture</Badge>
        <h3 className="text-2xl font-semibold">Suggested build shape</h3>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2">
        <ListPanel title="System" items={report.technical.architecture} />
        <ListPanel title="API" items={report.technical.apiEndpoints} />
        <ListPanel title="Database" items={report.technical.databaseEntities} />
        <ListPanel title="Stack" items={report.technical.stack} />
      </CardContent>
    </Card>
  );
}

function ListPanel({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl bg-secondary/50 p-4">
      <h4 className="font-semibold">{title}</h4>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
        {items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}
