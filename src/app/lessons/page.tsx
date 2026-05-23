import { Suspense } from "react";
import { LessonsPage } from "@/components/lessons/lessons-page";

export default function LessonsRoute() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LessonsPage />
    </Suspense>
  );
}