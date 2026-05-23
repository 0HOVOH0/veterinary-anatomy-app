"use client";

import Link from "next/link";
import { useState } from "react";

import { mindMapRoot } from "@/data/mind-map";
import { type MindMapNode } from "@/types";
import { SectionCard } from "@/components/ui/section-card";

function TreeNode({ node, depth = 0 }: { node: MindMapNode; depth?: number }) {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = Boolean(node.children?.length);

  return (
    <div className="space-y-3">
      <div
        className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3"
        style={{ marginLeft: `${depth * 18}px` }}
      >
        {hasChildren ? (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-600"
          >
            {expanded ? "−" : "+"}
          </button>
        ) : (
          <span className="h-8 w-8 rounded-full bg-slate-100" />
        )}
        <div className="flex-1">
          <p className="font-semibold text-ink">{node.label}</p>
        </div>
        {node.chapterId ? (
          <Link href={`/lessons?chapter=${node.chapterId}`} className="text-sm font-semibold text-blue-700">
            前往 Lessons
          </Link>
        ) : null}
      </div>

      {hasChildren && expanded ? (
        <div className="space-y-3">
          {node.children?.map((child) => <TreeNode key={child.id} node={child} depth={depth + 1} />)}
        </div>
      ) : null}
    </div>
  );
}

export function MindMapPage() {
  return (
    <div className="space-y-6">
      <SectionCard
        title="心智圖"
        description="把脈管學的主幹章節做成可展開樹狀圖，點節點就能跳到對應學習頁。"
      >
        <div className="rounded-[28px] bg-[linear-gradient(135deg,rgba(16,36,62,0.04),rgba(217,70,122,0.04))] p-5">
          <TreeNode node={mindMapRoot} />
        </div>
      </SectionCard>
    </div>
  );
}
