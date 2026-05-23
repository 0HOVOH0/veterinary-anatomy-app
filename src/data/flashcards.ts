import { type Flashcard } from "@/types";

export const flashcards: Flashcard[] = [
  {
    id: "fc-systemic",
    chapterId: "heart",
    front: "系統循環從哪個心室開始？最終回到哪個心房？",
    back: "由左心室射出，經全身組織後回流至右心房。",
    tags: ["systemic circulation", "heart"],
    difficulty: "easy",
    mastery: 2
  },
  {
    id: "fc-pulmonary",
    chapterId: "heart",
    front: "肺循環的主要路徑是什麼？",
    back: "右心室 → 肺動脈 → 肺毛細血管 → 肺靜脈 → 左心房。",
    tags: ["pulmonary circulation"],
    difficulty: "easy",
    mastery: 1
  },
  {
    id: "fc-aortic-arch",
    chapterId: "artery",
    front: "主動脈弓在犬常見的重要分支有哪些？",
    back: "通常包括頭臂幹與左鎖骨下動脈，之後再分出相關頭頸與前肢分支。",
    tags: ["aortic arch", "artery"],
    difficulty: "medium",
    mastery: 2
  },
  {
    id: "fc-arterial-wall",
    chapterId: "artery",
    front: "動脈壁三層構造分別是什麼？",
    back: "內膜 tunica intima、中膜 tunica media、外膜 tunica externa。",
    tags: ["arterial wall"],
    difficulty: "easy",
    mastery: 3
  },
  {
    id: "fc-cranial-vena-cava",
    chapterId: "vein",
    front: "前腔靜脈主要回收哪兩大區域的靜脈血？",
    back: "主要回收頭頸部與前肢，以及部分胸壁結構的靜脈回流。",
    tags: ["cranial vena cava"],
    difficulty: "medium",
    mastery: 1
  },
  {
    id: "fc-azygos",
    chapterId: "vein",
    front: "奇靜脈在解剖學上最值得注意的比較點是什麼？",
    back: "不同物種可能以右側或左側奇靜脈為主，是常見比較題。",
    tags: ["azygos vein", "species difference"],
    difficulty: "medium",
    mastery: 0
  },
  {
    id: "fc-thoracic-duct",
    chapterId: "lymph",
    front: "胸導管在淋巴循環中扮演什麼角色？",
    back: "它是最大的淋巴管，將多數身體區域的淋巴送回大靜脈近心端。",
    tags: ["thoracic duct"],
    difficulty: "easy",
    mastery: 1
  },
  {
    id: "fc-cisterna",
    chapterId: "lymph",
    front: "乳糜池通常位於哪個淋巴回流路徑上？",
    back: "腹腔與後軀幹淋巴先匯入乳糜池，再進入胸導管。",
    tags: ["cisterna chyli", "lymph flow"],
    difficulty: "medium",
    mastery: 2
  },
  {
    id: "fc-afferent-efferent",
    chapterId: "nerve",
    front: "afferent 與 efferent 的方向差異是什麼？",
    back: "afferent 將訊息帶向中樞；efferent 將訊息由中樞送往效應器。",
    tags: ["afferent", "efferent"],
    difficulty: "easy",
    mastery: 1
  },
  {
    id: "fc-vagus",
    chapterId: "nerve",
    front: "迷走神經屬於哪一類神經功能最具代表性？",
    back: "它是副交感神經的重要輸出，調節心臟、消化道等內臟功能。",
    tags: ["vagus nerve", "parasympathetic"],
    difficulty: "medium",
    mastery: 2
  }
];
