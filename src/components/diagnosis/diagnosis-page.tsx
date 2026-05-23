"use client";

import Link from "next/link";

import { useQuizResults } from "@/hooks/use-quiz-results";
import { chapterMap } from "@/lib/content";
import { getChapterStats, getRecommendedChapters, getTopicWeaknesses } from "@/lib/diagnosis";
import { formatPercent } from "@/lib/utils";
import { EmptyState } from "@/components/ui/empty-state";
import { ProgressBar } from "@/components/ui/progress-bar";
import { SectionCard } from "@/components/ui/section-card";

export function DiagnosisPage() {
  const { results, ready } = useQuizResults();

  if (!ready) {
    return null;
  }

  const chapterStats = getChapterStats(results);
  const weaknesses = getTopicWeaknesses(results);
  const recommended = getRecommendedChapters(results);

  return (
    <div className="space-y-6">
      <SectionCard title="學習診斷" description="根據 Quiz 紀錄統計章節正確率、弱點主題與推薦複習方向。">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-slate-50 p-4">
            <p className="text-sm font-medium text-slate-500">總作答次數</p>
            <p className="mt-2 text-3xl font-bold text-ink">{results.length}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4">
            <p className="text-sm font-medium text-slate-500">弱點主題數</p>
            <p className="mt-2 text-3xl font-bold text-ink">{weaknesses.filter((item) => item.wrongCount > 0).length}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4">
            <p className="text-sm font-medium text-slate-500">推薦複習章節</p>
            <p className="mt-2 text-3xl font-bold text-ink">{recommended.length}</p>
          </div>
        </div>
      </SectionCard>

      {results.length === 0 ? (
        <EmptyState
          title="目前還沒有診斷資料"
          description="先到 Quiz 至少完成幾題，本頁才會根據你的作答表現計算章節正確率與弱點排名。"
        />
      ) : (
        <>
          <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
            <SectionCard title="章節正確率" description="使用 progress bar 快速掌握哪一章最不穩。">
              <div className="space-y-4">
                {chapterStats.map((stat) => (
                  <div key={stat.chapterId} className="rounded-2xl border border-slate-200 p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-ink">{chapterMap[stat.chapterId]?.titleZh}</p>
                        <p className="text-sm text-slate-500">
                          {stat.correct} / {stat.total} 題
                        </p>
                      </div>
                      <span className="font-semibold text-slate-600">
                        {stat.total === 0 ? "未作答" : formatPercent(stat.accuracy)}
                      </span>
                    </div>
                    <ProgressBar value={stat.total === 0 ? 0 : stat.accuracy} colorClass="bg-vessel-vein" />
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="推薦複習章節" description="把最低正確率的章節優先拉回學習流程。">
              <div className="space-y-4">
                {recommended.map((item, index) => (
                  <div key={item.chapterId} className="rounded-2xl border border-slate-200 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Priority #{index + 1}</p>
                    <p className="mt-2 text-lg font-bold text-ink">{chapterMap[item.chapterId]?.titleZh}</p>
                    <p className="text-sm text-slate-500">正確率 {formatPercent(item.accuracy)}</p>
                    <div className="mt-4 flex gap-3">
                      <Link href={`/lessons?chapter=${item.chapterId}`} className="rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-white">
                        看 Lessons
                      </Link>
                      <Link href={`/quiz?chapter=${item.chapterId}`} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-ink">
                        再刷題
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </section>

          <SectionCard title="弱點排名" description="按主題切細，直接跳轉到相關內容。">
            <div className="space-y-4">
              {weaknesses.map((weakness, index) => (
                <div key={`${weakness.chapterId}-${weakness.topic}`} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Weakness #{index + 1}</p>
                      <p className="mt-1 text-lg font-bold text-ink">{weakness.topic}</p>
                      <p className="text-sm text-slate-500">
                        {chapterMap[weakness.chapterId]?.titleZh} · 錯誤 {weakness.wrongCount} 次
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <Link href={`/lessons?chapter=${weakness.chapterId}`} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-ink">
                        回章節
                      </Link>
                      <Link href={`/quiz?chapter=${weakness.chapterId}`} className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white">
                        加強練習
                      </Link>
                    </div>
                  </div>
                  <ProgressBar value={weakness.accuracy} colorClass="bg-vessel-artery" className="mt-4" />
                </div>
              ))}
            </div>
          </SectionCard>
        </>
      )}
    </div>
  );
}
