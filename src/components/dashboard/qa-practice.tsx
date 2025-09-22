"use client";

import { getPracticeQuestions } from "@/app/dashboard/actions";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Question } from "@/lib/types";
import { AlertTriangle, Lightbulb, Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

function PracticeSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-10 w-1/3" />
      <Skeleton className="h-8 w-2/3" />
      <div className="space-y-2">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
      <Skeleton className="h-10 w-32" />
    </div>
  );
}

export function QAPractice() {
  const searchParams = useSearchParams();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  const grade = searchParams.get("grade");
  const subject = searchParams.get("subject");

  const fetchQuestions = (isInitial = false) => {
    if (!grade || !subject) return;

    if (isInitial) {
      startTransition(async () => {
        setQuestions([]);
        setError(null);
        const result = await getPracticeQuestions(subject, parseInt(grade));
        if ("error" in result) {
          setError(result.error);
        } else {
          setQuestions(result.questions);
        }
      });
    } else {
      setIsFetchingMore(true);
      startTransition(async () => {
        setError(null);
        const result = await getPracticeQuestions(subject, parseInt(grade));
        if ("error" in result) {
          setError(result.error);
        } else {
          setQuestions((prev) => [...prev, ...result.questions]);
        }
        setIsFetchingMore(false);
      });
    }
  };

  useEffect(() => {
    fetchQuestions(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grade, subject]);

  if (!grade || !subject) {
    return (
      <Alert>
        <Lightbulb className="h-4 w-4" />
        <AlertTitle>Welcome to your learning space!</AlertTitle>
        <AlertDescription>
          Please select a grade and subject from the sidebar to begin your
          learning voyage.
        </AlertDescription>
      </Alert>
    );
  }

  if (isPending && questions.length === 0) {
    return <PracticeSkeleton />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Learning Mode
        </h1>
        <p className="text-muted-foreground">
          Practice questions for Grade {grade} - {subject}
        </p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {questions.length > 0 && (
        <Accordion type="single" collapsible className="w-full">
          {questions.map((q, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">
                {q.question}
              </AccordionTrigger>
              <AccordionContent className="prose prose-sm max-w-none">
                <p>{q.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
      
      <div className="flex justify-center">
        <Button onClick={() => fetchQuestions(false)} disabled={isFetchingMore}>
          {isFetchingMore && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isFetchingMore ? 'Generating...' : 'Show More'}
        </Button>
      </div>
    </div>
  );
}
