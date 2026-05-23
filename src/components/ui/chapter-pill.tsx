import { CATEGORY_META } from "@/lib/constants";
import { chapterMap } from "@/lib/content";
import { cn } from "@/lib/utils";

type ChapterPillProps = {
  chapterId: string;
  className?: string;
};

export function ChapterPill({ chapterId, className }: ChapterPillProps) {
  const chapter = chapterMap[chapterId];

  if (!chapter) {
    return null;
  }

  const meta = CATEGORY_META[chapter.category];

  return (
    <span className={cn("rounded-full border px-3 py-1 text-xs font-semibold", meta.light, className)}>
      {chapter.titleZh} / {chapter.titleEn}
    </span>
  );
}
