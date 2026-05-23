import { Suspense } from "react";
import { QuizPage } from "@/components/quiz/quiz-page";

export default function QuizRoute() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <QuizPage />
    </Suspense>
  );
}