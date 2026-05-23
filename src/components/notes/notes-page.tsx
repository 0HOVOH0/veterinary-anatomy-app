"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { chapters } from "@/data/chapters";
import { useNotes } from "@/hooks/use-notes";
import { type UserNote } from "@/types";
import { formatDateTime } from "@/lib/utils";
import { chapterMap } from "@/lib/content";
import { MarkdownPreview } from "@/components/notes/markdown-preview";
import { SectionCard } from "@/components/ui/section-card";

const blankTemplate = `# 我的複習重點

- 血流路徑：
- 易混淆名詞：
- 常考比較：
`;

export function NotesPage() {
  const searchParams = useSearchParams();
  const defaultChapter = searchParams.get("chapter") ?? chapters[0]?.id ?? "heart";
  const { notes, saveNote, deleteNote, ready } = useNotes();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [chapterId, setChapterId] = useState(defaultChapter);
  const [content, setContent] = useState(blankTemplate);

  const sortedNotes = useMemo(
    () => [...notes].sort((left, right) => new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime()),
    [notes]
  );

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setChapterId(defaultChapter);
    setContent(blankTemplate);
  };

  useEffect(() => {
    if (!editingId) {
      setChapterId(defaultChapter);
    }
  }, [defaultChapter, editingId]);

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) {
      return;
    }

    const note: UserNote = {
      id: editingId ?? `note-${Date.now()}`,
      title: title.trim(),
      chapterId,
      content,
      updatedAt: new Date().toISOString()
    };

    saveNote(note);
    resetForm();
  };

  if (!ready) {
    return null;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <SectionCard title="建立 / 編輯筆記" description="資料存放在 localStorage，適合做個人化整理。">
        <div className="space-y-4">
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="筆記標題"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
          />

          <select
            value={chapterId}
            onChange={(event) => setChapterId(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
          >
            {chapters.map((chapter) => (
              <option key={chapter.id} value={chapter.id}>
                {chapter.titleZh} / {chapter.titleEn}
              </option>
            ))}
          </select>

          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            rows={16}
            className="w-full rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4 font-mono text-sm outline-none"
          />

          <div className="flex gap-3">
            <button type="button" onClick={handleSubmit} className="rounded-2xl bg-ink px-5 py-3 font-semibold text-white">
              {editingId ? "更新筆記" : "儲存筆記"}
            </button>
            <button type="button" onClick={resetForm} className="rounded-2xl border border-slate-200 px-5 py-3 font-semibold text-ink">
              清空
            </button>
          </div>
        </div>
      </SectionCard>

      <div className="space-y-6">
        <SectionCard title="Markdown 預覽" description="支援標題、清單、粗體與斜體。">
          <div className="rounded-[28px] bg-white p-2">
            <MarkdownPreview content={content} />
          </div>
        </SectionCard>

        <SectionCard title="已儲存筆記" description="可回頭編輯或刪除。">
          <div className="space-y-4">
            {sortedNotes.length === 0 ? (
              <p className="text-sm text-slate-500">目前還沒有筆記，先建立第一則吧。</p>
            ) : (
              sortedNotes.map((note) => (
                <div key={note.id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <p className="font-semibold text-ink">{note.title}</p>
                      <p className="mt-1 text-sm text-slate-500">
                        {chapterMap[note.chapterId]?.titleZh} · 更新於 {formatDateTime(note.updatedAt)}
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(note.id);
                          setTitle(note.title);
                          setChapterId(note.chapterId);
                          setContent(note.content);
                        }}
                        className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-ink"
                      >
                        編輯
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteNote(note.id)}
                        className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white"
                      >
                        刪除
                      </button>
                    </div>
                  </div>
                  <div className="mt-4 rounded-2xl bg-slate-50 p-4">
                    <MarkdownPreview content={note.content} />
                  </div>
                </div>
              ))
            )}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
