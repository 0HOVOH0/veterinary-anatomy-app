"use client";

import Link from "next/link";

import { chapters } from "@/data/chapters";
import { quizQuestions } from "@/data/quiz";
import { useFlashcardStore } from "@/hooks/use-flashcard-store";
import { useQuizResults } from "@/hooks/use-quiz-results";
import { getChapterStats, getTopicWeaknesses } from "@/lib/diagnosis";
import { chapterMap } from "@/lib/content";
import { formatDateTime, formatPercent, isToday } from "@/lib/utils";
import { EmptyState } from "@/components/ui/empty-state";
import { MetricCard } from "@/components/ui/metric-card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { SectionCard } from "@/components/ui/section-card";

const quickLinks = [
  { href: "/lessons", label: "學習 Lessons", description: "逐章閱讀與整理脈管學筆記" },
  { href: "/atlas", label: "圖片圖譜 Atlas", description: "看圖點標註，熟悉重要構造" },
  { href: "/mind-map", label: "心智圖 Mind Map", description: "把章節架構串成一張圖" },
  { href: "/quiz", label: "刷題 Quiz", description: "練題並即時看解析" },
  { href: "/flashcards", label: "複習卡 Flashcards", description: "用熟悉度驅動複習節奏" },
  { href: "/diagnosis", label: "診斷 Diagnosis", description: "查看弱點與推薦章節" }
];

export function DashboardPage() {
  const { results, ready: quizReady } = useQuizResults();
  const { mastery, ready: cardReady } = useFlashcardStore();

  if (!quizReady || !cardReady) {
    return null;
  }

  const chapterStats = getChapterStats(results);
  const weaknesses = getTopicWeaknesses(results).slice(0, 5);
  const wrongResults = results.filter((item) => !item.isCorrect).slice(0, 5);
  const todayReviewCount = results.filter((item) => isToday(item.answeredAt)).length;
  const lowMasteryCount = Object.values(mastery).filter((value) => value <= 1).length;
  const completionRate =
    quizQuestions.length === 0 ? 0 : (new Set(results.map((item) => item.questionId)).size / quizQuestions.length) * 100;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="今日複習數量"
          value={String(todayReviewCount)}
          hint="今天完成的刷題紀錄"
          accentClass="bg-vessel-heart"
        />
        <MetricCard
          label="題庫觸及率"
          value={formatPercent(completionRate)}
          hint="已經作答過的題目覆蓋率"
          accentClass="bg-vessel-vein"
        />
        <MetricCard
          label="待加強卡片"
          value={String(lowMasteryCount)}
          hint="熟悉度 0-1 的 flashcards"
          accentClass="bg-vessel-nerve"
        />
        <MetricCard
          label="章節數量"
          value={String(chapters.length)}
          hint="目前已整理的主題章節"
          accentClass="bg-vessel-lymph"
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <SectionCard
          title="快速入口"
          description="從閱讀、看圖、刷題到診斷，一次把今天的複習流程串起來。"
        >
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {quickLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-3xl border border-slate-200 bg-slate-50/80 p-4 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
              >
                <p className="font-semibold text-ink">{item.label}</p>
                <p className="mt-2 text-sm leading-6 text-slate-500">{item.description}</p>
              </Link>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="近期弱點"
          description="依題目表現自動排序，錯越多、正確率越低越優先。"
        >
          {weaknesses.length === 0 ? (
            <EmptyState
              title="尚未累積診斷資料"
              description="先到 Quiz 練幾題，這裡就會開始顯示弱點排名與推薦複習主題。"
            />
          ) : (
            <div className="space-y-4">
              {weaknesses.map((weakness, index) => (
                <div key={`${weakness.chapterId}-${weakness.topic}`} className="rounded-2xl border border-slate-200 p-4">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                        Weakness #{index + 1}
                      </p>
                      <p className="font-semibold text-ink">{weakness.topic}</p>
                      <p className="text-sm text-slate-500">{chapterMap[weakness.chapterId]?.titleZh}</p>
                    </div>
                    <Link href={`/quiz?chapter=${weakness.chapterId}`} className="text-sm font-semibold text-blue-700">
                      前往練習
                    </Link>
                  </div>
                  <ProgressBar value={weakness.accuracy} colorClass="bg-vessel-artery" />
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <SectionCard title="各章節正確率" description="依 Quiz 作答結果即時更新。">
          <div className="space-y-4">
            {chapterStats.map((stat) => (
              <div key={stat.chapterId} className="rounded-2xl border border-slate-200 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-ink">{chapterMap[stat.chapterId]?.titleZh}</p>
                    <p className="text-sm text-slate-500">
                      {stat.correct} / {stat.total} 題正確
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-slate-600">
                    {stat.total === 0 ? "未作答" : formatPercent(stat.accuracy)}
                  </span>
                </div>
                <ProgressBar
                  value={stat.total === 0 ? 0 : stat.accuracy}
                  colorClass={
                    stat.chapterId === "heart"
                      ? "bg-vessel-heart"
                      : stat.chapterId === "artery"
                        ? "bg-vessel-artery"
                        : stat.chapterId === "vein"
                          ? "bg-vessel-vein"
                          : stat.chapterId === "lymph"
                            ? "bg-vessel-lymph"
                            : "bg-vessel-nerve"
                  }
                />
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="最近錯題" description="快速回到最需要修正的觀念。">
          {wrongResults.length === 0 ? (
            <EmptyState
              title="目前沒有錯題紀錄"
              description="第一次作答時，錯題會自動出現在這裡，方便你立刻回頭複習。"
            />
          ) : (
            <div className="space-y-4">
              {wrongResults.map((result) => (
                <div key={`${result.questionId}-${result.answeredAt}`} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-ink">
                        {quizQuestions.find((item) => item.id === result.questionId)?.question}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        {chapterMap[result.chapterId]?.titleZh} · {result.topic}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-medium text-slate-400">
                      {formatDateTime(result.answeredAt)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      </section>
    </div>
  );
}
