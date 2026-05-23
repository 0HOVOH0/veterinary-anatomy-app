"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { atlasImages } from "@/data/atlas";
import { chapterMap } from "@/lib/content";
import { ChapterPill } from "@/components/ui/chapter-pill";
import { SectionCard } from "@/components/ui/section-card";

export function AtlasPage() {
  const searchParams = useSearchParams();
  const chapterFilter = searchParams.get("chapter") ?? "all";
  const [activeAnnotationId, setActiveAnnotationId] = useState<string | null>(null);

  const images = useMemo(() => {
    if (chapterFilter === "all") {
      return atlasImages;
    }

    return atlasImages.filter((image) => image.chapterId === chapterFilter);
  }, [chapterFilter]);

  return (
    <div className="space-y-6">
      <SectionCard
        title="圖片圖譜"
        description="目前使用 placeholder SVG 與 annotation 座標結構，之後可以直接替換成 PPT/PDF 匯出的圖。"
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/atlas" className={`rounded-full px-4 py-2 text-sm font-medium ${chapterFilter === "all" ? "bg-ink text-white" : "bg-slate-100 text-slate-600"}`}>
            全部
          </Link>
          {Object.values(chapterMap).map((chapter) => (
            <Link
              key={chapter.id}
              href={`/atlas?chapter=${chapter.id}`}
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                chapterFilter === chapter.id ? "bg-ink text-white" : "bg-slate-100 text-slate-600"
              }`}
            >
              {chapter.titleZh}
            </Link>
          ))}
        </div>
      </SectionCard>

      <div className="grid gap-6 xl:grid-cols-2">
        {images.map((image) => {
          const activeAnnotation = image.annotations.find((annotation) => annotation.id === activeAnnotationId) ?? image.annotations[0];

          return (
            <SectionCard
              key={image.id}
              title={image.title}
              description={`${chapterMap[image.chapterId]?.titleZh} 章節圖譜`}
            >
              <div className="space-y-4">
                <ChapterPill chapterId={image.chapterId} />
                <div className="relative overflow-hidden rounded-[24px] border border-slate-200 bg-slate-50">
                  <img src={image.imageUrl} alt={image.title} className="h-auto w-full object-cover" />
                  {image.annotations.map((annotation) => (
                    <button
                      key={annotation.id}
                      type="button"
                      onClick={() => setActiveAnnotationId(annotation.id)}
                      className={`absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-xs font-bold shadow-lg transition ${
                        activeAnnotation?.id === annotation.id
                          ? "border-white bg-ink text-white"
                          : "border-white bg-white/90 text-ink hover:bg-rose-50"
                      }`}
                      style={{ left: `${annotation.x}%`, top: `${annotation.y}%` }}
                    >
                      {annotation.abbreviation}
                    </button>
                  ))}
                </div>

                <div className="grid gap-4 lg:grid-cols-[1fr_0.95fr]">
                  <div className="grid gap-3">
                    {image.annotations.map((annotation) => (
                      <button
                        key={annotation.id}
                        type="button"
                        onClick={() => setActiveAnnotationId(annotation.id)}
                        className={`rounded-2xl border p-3 text-left ${
                          activeAnnotation?.id === annotation.id
                            ? "border-ink bg-slate-100"
                            : "border-slate-200 bg-white"
                        }`}
                      >
                        <p className="font-semibold text-ink">{annotation.labelZh}</p>
                        <p className="text-sm text-slate-500">
                          {annotation.labelEn} · {annotation.abbreviation}
                        </p>
                      </button>
                    ))}
                  </div>

                  {activeAnnotation ? (
                    <div className="rounded-3xl bg-slate-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Annotation Detail</p>
                      <h4 className="mt-2 text-lg font-bold text-ink">{activeAnnotation.labelZh}</h4>
                      <p className="text-sm text-slate-500">
                        {activeAnnotation.labelEn} · {activeAnnotation.abbreviation}
                      </p>
                      <p className="mt-4 text-sm leading-7 text-slate-700">{activeAnnotation.description}</p>
                      <div className="mt-4">
                        <ChapterPill chapterId={activeAnnotation.relatedChapterId} />
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </SectionCard>
          );
        })}
      </div>
    </div>
  );
}
