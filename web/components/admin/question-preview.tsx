"use client";

import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { RichDoc as RichDocView } from "@/components/rich-doc";
import type { Question } from "@/lib/api/client";
import { cn } from "@/lib/cn";
import { isDocEmpty, type RichDoc } from "@/lib/rich-doc";

export interface PreviewView {
  type: Question["type"];
  content: RichDoc;
  options: { id: string; label: RichDoc; points?: number }[];
  correct: string[];
  optionWeighted: boolean;
  explanation: RichDoc;
}

export const viewOfQuestion = (question: Question): PreviewView => ({
  type: question.type,
  content: question.content,
  options: question.options,
  correct: question.correct,
  optionWeighted: question.option_weighted,
  explanation: question.explanation,
});

export function QuestionPreview({
  view,
  header,
  correctAnswerLabel,
  explanationLabel,
}: {
  view: PreviewView;
  header: ReactNode;
  correctAnswerLabel: string;
  explanationLabel: string;
}) {
  return (
    <>
      {header}
      <RichDocView doc={view.content} className="leading-relaxed text-foreground" />
      {view.type === "isian" ? (
        <div className="rounded-control border border-success/30 bg-success-soft px-3.5 py-3 text-small">
          <p className="mb-1 text-label font-medium tracking-wide text-success-soft-foreground uppercase">{correctAnswerLabel}</p>
          {view.correct.map((answer) => (
            <p key={answer} className="font-medium text-success-soft-foreground">{answer}</p>
          ))}
        </div>
      ) : view.optionWeighted ? (
        <div className="space-y-2">
          {view.options.map((option) => (
            <div key={option.id} className="flex items-center gap-2.5 rounded-control border border-border px-3.5 py-2.5 text-small">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-caption font-semibold text-accent-soft-foreground">
                {option.points ?? 1}
              </span>
              <RichDocView doc={option.label} className="min-w-0 flex-1 text-foreground" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {view.options.map((option) => {
            const correct = view.correct.includes(option.id);
            return (
              <div
                key={option.id}
                className={cn(
                  "flex items-center gap-2.5 rounded-control border px-3.5 py-2.5 text-small",
                  correct ? "border-success/40 bg-success-soft" : "border-border",
                )}
              >
                {correct ? <CheckCircle2 className="size-4 shrink-0 text-success" /> : <span className="size-4 shrink-0" />}
                <RichDocView doc={option.label} className={cn("min-w-0 flex-1", correct ? "font-medium text-success-soft-foreground" : "text-foreground")} />
              </div>
            );
          })}
        </div>
      )}
      {!isDocEmpty(view.explanation) && (
        <div className="rounded-control border border-dashed border-border bg-surface-secondary px-3.5 py-3 text-small">
          <p className="mb-1 text-label font-medium tracking-wide text-muted uppercase">{explanationLabel}</p>
          <RichDocView doc={view.explanation} />
        </div>
      )}
    </>
  );
}
