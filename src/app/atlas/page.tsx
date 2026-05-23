import { Suspense } from "react";
import { AtlasPage } from "@/components/atlas/atlas-page";

export default function AtlasRoute() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AtlasPage />
    </Suspense>
  );
}