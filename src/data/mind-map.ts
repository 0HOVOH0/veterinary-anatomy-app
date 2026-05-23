import { type MindMapNode } from "@/types";

export const mindMapRoot: MindMapNode = {
  id: "vascular-root",
  label: "脈管學與周邊神經",
  children: [
    { id: "mind-heart", label: "心臟 Heart", chapterId: "heart" },
    { id: "mind-artery", label: "動脈 Artery", chapterId: "artery" },
    { id: "mind-vein", label: "靜脈 Venous System", chapterId: "vein" },
    { id: "mind-lymph", label: "淋巴 Lymphatic System", chapterId: "lymph" },
    { id: "mind-nerve", label: "周邊神經 Nervous System", chapterId: "nerve" }
  ]
};
