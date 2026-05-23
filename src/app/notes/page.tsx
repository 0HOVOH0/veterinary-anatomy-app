import { Suspense } from "react";
import { NotesPage } from "@/components/notes/notes-page";

export default function NotesRoute() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <NotesPage />
    </Suspense>
  );
}