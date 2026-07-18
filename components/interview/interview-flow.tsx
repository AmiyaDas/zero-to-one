"use client";

import { FormEvent, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import type {
  InterviewAnswer,
  InterviewResponse,
  ValidationReport
} from "@/lib/ai/schemas";

const exampleIdea =
  "A lightweight AI workspace that helps solo founders validate startup ideas, map competitors, and generate a build-ready MVP plan.";

export function InterviewFlow() {
  const [idea, setIdea] = useState("");
  const [interview, setInterview] = useState<InterviewResponse | null>(null);
  const [answersByQuestionId, setAnswersByQuestionId] = useState<Record<string, string>>({});
  const [report, setReport] = useState<ValidationReport | null>(null);
  const [status, setStatus] = useState<"idle" | "interviewing" | "validating">("idle");
  const [error, setError] = useState("");

  const characterCount = idea.trim().length;
  const canStartInterview = characterCount >= 24 && status === "idle";
  const answeredQuestions = useMemo(() => buildAnswers(interview, answersByQuestionId), [
    answersByQuestionId,
    interview
  ]);
  const canValidate =
    Boolean(interview) &&
    status === "idle" &&
    (interview?.isReadyForValidation || answeredQuestions.length === interview?.questions.length);

  async function handleInterviewSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canStartInterview) {
      return;
    }

    setError("");
    setReport(null);
    setInterview(null);
    setAnswersByQuestionId({});
    setStatus("interviewing");

    try {
      const response = await fetch("/api/interview", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          idea: idea.trim(),
          answers: []
        })
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to start interview.");
      }

      setInterview(payload);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to start interview.");
    } finally {
      setStatus("idle");
    }
  }

  async function handleValidation() {
    if (!interview) {
      return;
    }

    setError("");
    setReport(null);
    setStatus("validating");

    try {
      const response = await fetch("/api/validate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          normalizedIdea: interview.normalizedIdea,
          answers: answeredQuestions
        })
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to validate idea.");
      }

      setReport(payload);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to validate idea.");
    } finally {
      setStatus("idle");
    }
  }

  return (
    <div className="space-y-5">
      <Card className="relative overflow-hidden">
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
        <CardHeader>
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            Adaptive interview
          </div>
          <h2 className="text-2xl font-semibold tracking-tight">Describe the product idea</h2>
          <p className="text-sm text-muted-foreground">
            The UI calls the interview API, which routes through the AI orchestrator.
          </p>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleInterviewSubmit}>
            <Textarea
              aria-label="Startup idea"
              onChange={(event) => setIdea(event.target.value)}
              placeholder={exampleIdea}
              value={idea}
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                Add the customer, problem, and rough solution.{" "}
                <span className="text-foreground">{characterCount}</span> characters
              </p>
              <Button className="gap-2" disabled={!canStartInterview} type="submit">
                {status === "interviewing" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )}
                Start interview
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {error ? (
        <div className="rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-100">
          {error}
        </div>
      ) : null}

      {interview ? (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Normalized idea
                </p>
                <h3 className="mt-2 text-xl font-semibold">{interview.normalizedIdea.title}</h3>
              </div>
              <div className="rounded-full bg-secondary px-3 py-1 text-sm text-muted-foreground">
                {Math.round(interview.confidence * 100)}% confidence
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              {interview.normalizedIdea.description}
            </p>
          </CardHeader>
          <CardContent className="space-y-5">
            {interview.questions.length ? (
              <div className="space-y-4">
                {interview.questions.map((question) => (
                  <div className="rounded-2xl bg-secondary/50 p-4" key={question.id}>
                    <label className="space-y-3">
                      <span className="block font-medium">{question.question}</span>
                      <span className="block text-sm text-muted-foreground">{question.reason}</span>
                      <Textarea
                        className="min-h-24"
                        onChange={(event) =>
                          setAnswersByQuestionId((current) => ({
                            ...current,
                            [question.id]: event.target.value
                          }))
                        }
                        placeholder="Answer briefly for the demo..."
                        value={answersByQuestionId[question.id] ?? ""}
                      />
                    </label>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-2 rounded-2xl bg-primary/10 p-4 text-sm text-primary">
                <CheckCircle2 className="h-4 w-4" />
                The idea has enough context to run validation.
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                {interview.assumptions.join(" ")}
              </p>
              <Button className="gap-2" disabled={!canValidate} onClick={handleValidation}>
                {status === "validating" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Run validation
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : null}

      {report ? (
        <Card>
          <CardHeader>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Validation API preview
            </p>
            <div className="flex items-end gap-3">
              <span className="text-5xl font-semibold">{report.score}</span>
              <span className="pb-2 text-muted-foreground">/ 100</span>
            </div>
            <p className="text-sm text-muted-foreground">{report.summary}</p>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <ReportList title="Risks" items={report.risks} />
            <ReportList title="Assumptions" items={report.assumptions} />
            <ReportList title="Next Experiments" items={report.nextExperiments} />
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}

function buildAnswers(
  interview: InterviewResponse | null,
  answersByQuestionId: Record<string, string>
): InterviewAnswer[] {
  if (!interview) {
    return [];
  }

  return interview.questions
    .map((question) => ({
      questionId: question.id,
      question: question.question,
      answer: answersByQuestionId[question.id]?.trim() ?? ""
    }))
    .filter((answer) => answer.answer.length > 0);
}

function ReportList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl bg-secondary/50 p-4">
      <h4 className="font-semibold">{title}</h4>
      <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
        {items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}
