"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { chapters } from "@/data/chapters";
import { quizQuestions } from "@/data/quiz";
import { useQuizResults } from "@/hooks/use-quiz-results";
import { chapterMap } from "@/lib/content";
import { type QuizQuestion } from "@/types";
import { SectionCard } from "@/components/ui/section-card";

function isAnswerCorrect(question: QuizQuestion, selected: string[]) {
  const sortedSelected = [...selected].sort();
  const sortedAnswer = [...question.correctAnswer].sort();

  return JSON.stringify(sortedSelected) === JSON.stringify(sortedAnswer);
}

export function QuizPage() {
  const searchParams = useSearchParams();
  const initialChapter = searchParams.get("chapter") ?? "all";
  const [chapterFilter, setChapterFilter] = useState(initialChapter);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [startedAt, setStartedAt] = useState(Date.now());
  const { addResult, ready } = useQuizResults();

  const filteredQuestions = useMemo(() => {
    if (chapterFilter === "all") {
      return quizQuestions;
    }

    return quizQuestions.filter((question) => question.chapterId === chapterFilter);
  }, [chapterFilter]);

  const activeQuestion = filteredQuestions[questionIndex] ?? filteredQuestions[0];

  useEffect(() => {
    setChapterFilter(initialChapter);
  }, [initialChapter]);

  useEffect(() => {
    setQuestionIndex(0);
    setSelectedAnswer([]);
    setSubmitted(false);
    setStartedAt(Date.now());
  }, [chapterFilter]);

  const handleSingleChoice = (optionId: string) => {
    if (submitted) {
      return;
    }

    setSelectedAnswer([optionId]);
  };

  const handleMultipleChoice = (optionId: string) => {
    if (submitted) {
      return;
    }

    setSelectedAnswer((prev) =>
      prev.includes(optionId) ? prev.filter((item) => item !== optionId) : [...prev, optionId]
    );
  };

  const handleOrderingSelect = (optionId: string) => {
    if (submitted) {
      return;
    }

    setSelectedAnswer((prev) => (prev.includes(optionId) ? prev : [...prev, optionId]));
  };

  const handleOrderingReset = () => {
    if (submitted) {
      return;
    }

    setSelectedAnswer([]);
  };

  const handleSubmit = () => {
    if (!activeQuestion || selectedAnswer.length === 0 || submitted) {
      return;
    }

    const correct = isAnswerCorrect(activeQuestion, selectedAnswer);

    addResult({
      questionId: activeQuestion.id,
      chapterId: activeQuestion.chapterId,
      topic: activeQuestion.topic,
      isCorrect: correct,
      selectedAnswer,
      answeredAt: new Date().toISOString(),
      timeSpent: Math.round((Date.now() - startedAt) / 1000)
    });

    setSubmitted(true);
  };

  const goToNext = () => {
    setQuestionIndex((index) => (index + 1) % filteredQuestions.length);
    setSelectedAnswer([]);
    setSubmitted(false);
    setStartedAt(Date.now());
  };

  if (!ready) {
    return null;
  }

  return (
    <div className="space-y-6">
      <SectionCard title="刷題" description="支援單選、多選、排序題；答完立即看解析並寫入本地紀錄。">
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setChapterFilter("all")}
            className={`rounded-full px-4 py-2 text-sm font-medium ${chapterFilter === "all" ? "bg-ink text-white" : "bg-slate-100 text-slate-600"}`}
          >
            全部章節
          </button>
          {chapters.map((chapter) => (
            <button
              key={chapter.id}
              type="button"
              onClick={() => setChapterFilter(chapter.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                chapterFilter === chapter.id ? "bg-ink text-white" : "bg-slate-100 text-slate-600"
              }`}
            >
              {chapter.titleZh}
            </button>
          ))}
        </div>
      </SectionCard>

      {activeQuestion ? (
        <SectionCard
          title={`Question ${questionIndex + 1}`}
          description={`${chapterMap[activeQuestion.chapterId]?.titleZh} · ${activeQuestion.topic} · ${activeQuestion.type}`}
        >
          <div className="space-y-6">
            <div>
              <p className="text-2xl font-bold leading-10 text-ink">{activeQuestion.question}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeQuestion.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {activeQuestion.type === "single-choice" ? (
              <div className="grid gap-3">
                {activeQuestion.options.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSingleChoice(option.id)}
                    className={`rounded-2xl border p-4 text-left ${
                      selectedAnswer.includes(option.id) ? "border-ink bg-slate-100" : "border-slate-200 bg-white"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            ) : null}

            {activeQuestion.type === "multiple-choice" ? (
              <div className="grid gap-3">
                {activeQuestion.options.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleMultipleChoice(option.id)}
                    className={`rounded-2xl border p-4 text-left ${
                      selectedAnswer.includes(option.id) ? "border-ink bg-slate-100" : "border-slate-200 bg-white"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            ) : null}

            {activeQuestion.type === "ordering" ? (
              <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
                <div className="space-y-3">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">可選步驟</p>
                  {activeQuestion.options.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleOrderingSelect(option.id)}
                      className={`w-full rounded-2xl border p-4 text-left ${
                        selectedAnswer.includes(option.id) ? "border-emerald-400 bg-emerald-50" : "border-slate-200 bg-white"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
                <div className="space-y-3 rounded-3xl bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">你的排序</p>
                    <button type="button" onClick={handleOrderingReset} className="text-sm font-semibold text-blue-700">
                      清空
                    </button>
                  </div>
                  {selectedAnswer.length === 0 ? (
                    <p className="text-sm text-slate-500">依序點選左邊步驟，建立你的答案。</p>
                  ) : (
                    selectedAnswer.map((answerId, index) => {
                      const option = activeQuestion.options.find((item) => item.id === answerId);
                      return (
                        <div key={answerId} className="rounded-2xl border border-slate-200 bg-white p-4">
                          <span className="mr-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">
                            {index + 1}
                          </span>
                          {option?.label}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            ) : null}

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={selectedAnswer.length === 0 || submitted}
                className="rounded-2xl bg-ink px-5 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                送出答案
              </button>
              <Link href={`/lessons?chapter=${activeQuestion.chapterId}`} className="rounded-2xl border border-slate-200 bg-white px-5 py-3 font-semibold text-ink">
                回本章筆記
              </Link>
            </div>

            {submitted ? (
              <div className={`rounded-[28px] p-5 ${isAnswerCorrect(activeQuestion, selectedAnswer) ? "bg-emerald-50" : "bg-rose-50"}`}>
                <p className={`text-lg font-bold ${isAnswerCorrect(activeQuestion, selectedAnswer) ? "text-emerald-700" : "text-rose-700"}`}>
                  {isAnswerCorrect(activeQuestion, selectedAnswer) ? "答對了" : "這題答錯了"}
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-700">{activeQuestion.explanation}</p>
                <div className="mt-4 rounded-2xl bg-white/80 p-4 text-sm text-slate-700">
                  正確答案：
                  {" "}
                  {activeQuestion.correctAnswer
                    .map((answerId) => activeQuestion.options.find((option) => option.id === answerId)?.label ?? answerId)
                    .join(" → ")}
                </div>
                <button type="button" onClick={goToNext} className="mt-4 rounded-2xl bg-ink px-5 py-3 font-semibold text-white">
                  下一題
                </button>
              </div>
            ) : null}
          </div>
        </SectionCard>
      ) : (
        <SectionCard title="刷題" description="目前沒有符合條件的題目。">
          <p className="text-sm text-slate-500">切換其他章節，或到資料檔再加入更多題目即可。</p>
        </SectionCard>
      )}
    </div>
  );
}
