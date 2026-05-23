"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { chapters } from "@/data/chapters";
import { getChapterCards } from "@/lib/content";
import { useFlashcardStore } from "@/hooks/use-flashcard-store";
import { CATEGORY_META } from "@/lib/constants";
import { ChapterPill } from "@/components/ui/chapter-pill";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionCard } from "@/components/ui/section-card";

export function LessonsPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialChapterId = searchParams.get("chapter") ?? chapters[0]?.id ?? "heart";
  const [query, setQuery] = useState(initialQuery);
  const [selectedChapterId, setSelectedChapterId] = useState(initialChapterId);
  const { saveCards } = useFlashcardStore();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setSelectedChapterId(initialChapterId);
  }, [initialChapterId]);

  const filteredChapters = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return chapters;
    }

    return chapters.filter((chapter) => {
      const haystack = [
        chapter.titleZh,
        chapter.titleEn,
        chapter.summary,
        ...chapter.keyTerms,
        ...chapter.importantPoints,
        ...chapter.topics.flatMap((topic) => [
          topic.titleZh,
          topic.titleEn,
          topic.explanation,
          ...topic.keyTerms,
          ...topic.takeaways,
          ...topic.examFocus
        ])
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [query]);

  const activeChapter =
    filteredChapters.find((chapter) => chapter.id === selectedChapterId) ?? filteredChapters[0];

  return (
    <div className="grid gap-6 xl:grid-cols-[320px_1fr]">
      <SectionCard title="章節列表" description="搜尋章節、術語與常考點。">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜尋章節或關鍵字"
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>

          <div className="medical-scrollbar max-h-[70vh] space-y-3 overflow-y-auto pr-2">
            {filteredChapters.map((chapter) => {
              const meta = CATEGORY_META[chapter.category];
              const isActive = activeChapter?.id === chapter.id;

              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setSelectedChapterId(chapter.id)}
                  className={`w-full rounded-3xl border p-4 text-left transition ${
                    isActive ? "border-transparent bg-ink text-white shadow-soft" : "border-slate-200 bg-slate-50 hover:bg-white"
                  }`}
                >
                  <div className={`mb-3 h-2 w-14 rounded-full ${meta.color}`} />
                  <p className="font-semibold">{chapter.titleZh}</p>
                  <p className={`text-sm ${isActive ? "text-slate-200" : "text-slate-500"}`}>{chapter.titleEn}</p>
                  <p className={`mt-2 text-sm leading-6 ${isActive ? "text-slate-200" : "text-slate-500"}`}>
                    {chapter.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </SectionCard>

      {!activeChapter ? (
        <EmptyState title="找不到符合的章節" description="試試其他英文關鍵字、中文主題或章節名稱。" />
      ) : (
        <div className="space-y-6">
          <SectionCard title={`${activeChapter.titleZh} ${activeChapter.titleEn}`} description={activeChapter.summary}>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-4">
                <ChapterPill chapterId={activeChapter.id} />
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">English Key Terms</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeChapter.keyTerms.map((term) => (
                      <span key={term} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600">
                        {term}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => saveCards(getChapterCards(activeChapter.id).map((card) => card.id))}
                className="rounded-2xl bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                加入複習卡
              </button>
            </div>
          </SectionCard>

          <SectionCard title="重點整理" description="先抓主幹，再往下記分支與例外。">
            <div className="grid gap-4 md:grid-cols-2">
              {activeChapter.importantPoints.map((point) => (
                <div key={point} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="text-sm leading-7 text-slate-700">{point}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <div className="space-y-4">
            {activeChapter.topics.map((topic) => (
              <SectionCard
                key={topic.id}
                title={`${topic.titleZh} · ${topic.titleEn}`}
                description="中文解釋、英文關鍵詞與常考點整合"
              >
                <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                  <div className="space-y-4">
                    <p className="leading-7 text-slate-700">{topic.explanation}</p>
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Key Terms</h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {topic.keyTerms.map((term) => (
                          <span key={term} className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600">
                            {term}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <div className="rounded-2xl bg-rose-50 p-4">
                      <h5 className="font-semibold text-rose-700">重點整理</h5>
                      <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                        {topic.takeaways.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl bg-blue-50 p-4">
                      <h5 className="font-semibold text-blue-700">常考點</h5>
                      <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                        {topic.examFocus.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </SectionCard>
            ))}
          </div>

          <SectionCard title="延伸複習" description="用不同互動模式補強這一章。">
            <div className="grid gap-4 md:grid-cols-3">
              <Link href={`/atlas?chapter=${activeChapter.id}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-semibold text-ink">看 Atlas 標註</p>
                <p className="mt-2 text-sm text-slate-500">把結構位置和名詞一起記。</p>
              </Link>
              <Link href={`/quiz?chapter=${activeChapter.id}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-semibold text-ink">刷本章 Quiz</p>
                <p className="mt-2 text-sm text-slate-500">立刻驗證是否真的記住。</p>
              </Link>
              <Link href={`/notes?chapter=${activeChapter.id}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-semibold text-ink">寫本章 Notes</p>
                <p className="mt-2 text-sm text-slate-500">把自己的整理留在本地端。</p>
              </Link>
            </div>
          </SectionCard>
        </div>
      )}
    </div>
  );
}
