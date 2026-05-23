"use client";

import { useMemo, useState } from "react";

import { chapters } from "@/data/chapters";
import { flashcards } from "@/data/flashcards";
import { useFlashcardStore } from "@/hooks/use-flashcard-store";
import { chapterMap } from "@/lib/content";
import { SectionCard } from "@/components/ui/section-card";

export function FlashcardsPage() {
  const [selectedChapter, setSelectedChapter] = useState("all");
  const [savedOnly, setSavedOnly] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const { getMastery, markKnown, markUnknown, savedDeck, toggleSavedCard, ready } = useFlashcardStore();

  const orderedCards = useMemo(() => {
    const filtered = flashcards.filter((card) => {
      if (selectedChapter !== "all" && card.chapterId !== selectedChapter) {
        return false;
      }

      if (savedOnly && !savedDeck.includes(card.id)) {
        return false;
      }

      return true;
    });

    return [...filtered].sort(
      (left, right) => getMastery(left.id, left.mastery) - getMastery(right.id, right.mastery)
    );
  }, [getMastery, savedDeck, savedOnly, selectedChapter]);

  const activeCard = orderedCards[activeIndex] ?? orderedCards[0];

  const moveNext = () => {
    setFlipped(false);
    setActiveIndex((index) => (orderedCards.length === 0 ? 0 : (index + 1) % orderedCards.length));
  };

  if (!ready) {
    return null;
  }

  return (
    <div className="space-y-6">
      <SectionCard title="複習卡" description="用熟悉度排序，越不熟的卡越早出現。">
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSelectedChapter("all")}
            className={`rounded-full px-4 py-2 text-sm font-medium ${selectedChapter === "all" ? "bg-ink text-white" : "bg-slate-100 text-slate-600"}`}
          >
            全部章節
          </button>
          {chapters.map((chapter) => (
            <button
              key={chapter.id}
              type="button"
              onClick={() => {
                setSelectedChapter(chapter.id);
                setActiveIndex(0);
                setFlipped(false);
              }}
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                selectedChapter === chapter.id ? "bg-ink text-white" : "bg-slate-100 text-slate-600"
              }`}
            >
              {chapter.titleZh}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setSavedOnly((value) => !value);
              setActiveIndex(0);
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium ${savedOnly ? "bg-rose-600 text-white" : "bg-slate-100 text-slate-600"}`}
          >
            只看收藏卡
          </button>
        </div>
      </SectionCard>

      {activeCard ? (
        <SectionCard title="Flashcard Session" description={`${activeIndex + 1} / ${orderedCards.length}`}>
          <div className="space-y-5">
            <div
              className="min-h-[320px] cursor-pointer rounded-[32px] border border-slate-200 bg-[linear-gradient(135deg,#10243E,#1C4670)] p-6 text-white shadow-soft"
              onClick={() => setFlipped((value) => !value)}
            >
              <div className="mb-6 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-300">
                  {flipped ? "Back" : "Front"}
                </p>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleSavedCard(activeCard.id);
                  }}
                  className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold"
                >
                  {savedDeck.includes(activeCard.id) ? "已收藏" : "收藏"}
                </button>
              </div>
              <div className="flex min-h-[210px] items-center">
                <p className="text-2xl font-semibold leading-10">{flipped ? activeCard.back : activeCard.front}</p>
              </div>
              <div className="mt-6 flex items-center justify-between text-sm text-slate-300">
                <span>{chapterMap[activeCard.chapterId]?.titleZh}</span>
                <span>Mastery {getMastery(activeCard.id, activeCard.mastery)} / 5</span>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <button
                type="button"
                onClick={() => setFlipped((value) => !value)}
                className="rounded-2xl border border-slate-200 bg-white px-5 py-3 font-semibold text-ink"
              >
                {flipped ? "看正面" : "翻卡看答案"}
              </button>
              <button
                type="button"
                onClick={() => {
                  markUnknown(activeCard.id, activeCard.mastery);
                  moveNext();
                }}
                className="rounded-2xl bg-amber-500 px-5 py-3 font-semibold text-white"
              >
                不熟
              </button>
              <button
                type="button"
                onClick={() => {
                  markKnown(activeCard.id, activeCard.mastery);
                  moveNext();
                }}
                className="rounded-2xl bg-emerald-600 px-5 py-3 font-semibold text-white"
              >
                熟
              </button>
            </div>
          </div>
        </SectionCard>
      ) : (
        <SectionCard title="複習卡" description="目前沒有符合條件的卡片。">
          <p className="text-sm text-slate-500">
            你可以先從 Lessons 頁面按「加入複習卡」，或切換篩選條件看看。
          </p>
        </SectionCard>
      )}
    </div>
  );
}
