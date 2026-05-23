import { type QuizQuestion } from "@/types";

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q-systemic-path",
    chapterId: "heart",
    topic: "Systemic circulation",
    type: "ordering",
    question: "請依序排列系統循環的主要路徑。",
    options: [
      { id: "left-ventricle", label: "Left ventricle" },
      { id: "systemic-arteries", label: "Systemic arteries" },
      { id: "systemic-capillary", label: "Systemic capillary beds" },
      { id: "systemic-veins", label: "Systemic veins" },
      { id: "right-atrium", label: "Right atrium" }
    ],
    correctAnswer: [
      "left-ventricle",
      "systemic-arteries",
      "systemic-capillary",
      "systemic-veins",
      "right-atrium"
    ],
    explanation:
      "系統循環由左心室開始，經動脈至微血管完成交換，再由靜脈回到右心房。",
    difficulty: "easy",
    tags: ["heart", "circulation"]
  },
  {
    id: "q-pulmonary-path",
    chapterId: "heart",
    topic: "Pulmonary circulation",
    type: "single-choice",
    question: "下列哪一項最符合肺循環路徑？",
    options: [
      { id: "a", label: "右心室 → 肺動脈 → 肺毛細血管 → 肺靜脈 → 左心房" },
      { id: "b", label: "左心室 → 主動脈 → 肺毛細血管 → 肺靜脈 → 右心房" },
      { id: "c", label: "右心房 → 肺靜脈 → 肺毛細血管 → 左心房" },
      { id: "d", label: "左心房 → 肺動脈 → 肺毛細血管 → 右心室" }
    ],
    correctAnswer: ["a"],
    explanation: "肺循環由右心室將缺氧血送到肺，再以肺靜脈回到左心房。",
    difficulty: "easy",
    tags: ["pulmonary", "heart"]
  },
  {
    id: "q-aortic-arch",
    chapterId: "artery",
    topic: "Aortic arch",
    type: "multiple-choice",
    question: "犬的主動脈弓常見重要分支可包含哪些？",
    options: [
      { id: "a", label: "Brachiocephalic trunk" },
      { id: "b", label: "Left subclavian artery" },
      { id: "c", label: "Portal vein" },
      { id: "d", label: "Pulmonary trunk" }
    ],
    correctAnswer: ["a", "b"],
    explanation:
      "主動脈弓常見重要分支為頭臂幹與左鎖骨下動脈；門脈與肺動脈幹不屬於此段分支。",
    difficulty: "medium",
    tags: ["artery", "arch"]
  },
  {
    id: "q-cvc-branches",
    chapterId: "vein",
    topic: "Cranial vena cava",
    type: "multiple-choice",
    question: "關於前腔靜脈回流的描述，哪些較合理？",
    options: [
      { id: "a", label: "可接受頭頸部回流" },
      { id: "b", label: "可接受前肢回流" },
      { id: "c", label: "直接接受乳糜池輸入" },
      { id: "d", label: "與臂頭靜脈關係密切" }
    ],
    correctAnswer: ["a", "b", "d"],
    explanation:
      "前腔靜脈主要與頭頸、前肢及臂頭靜脈相關；乳糜池屬淋巴系統，不直接注入前腔靜脈。",
    difficulty: "medium",
    tags: ["vein", "cranial vena cava"]
  },
  {
    id: "q-lymph-flow",
    chapterId: "lymph",
    topic: "Lymph circulation flow",
    type: "ordering",
    question: "請依序排列典型淋巴回流路徑。",
    options: [
      { id: "interstitial", label: "Interstitial fluid" },
      { id: "lymph-capillary", label: "Lymph capillary" },
      { id: "lymph-vessel", label: "Lymphatic vessel" },
      { id: "lymph-node", label: "Lymph node" },
      { id: "thoracic-duct", label: "Thoracic duct" },
      { id: "vein", label: "Large vein near the heart" }
    ],
    correctAnswer: [
      "interstitial",
      "lymph-capillary",
      "lymph-vessel",
      "lymph-node",
      "thoracic-duct",
      "vein"
    ],
    explanation:
      "淋巴回流由組織液開始，經淋巴毛細管、淋巴管與淋巴結，最後透過胸導管回到大靜脈。",
    difficulty: "medium",
    tags: ["lymph", "thoracic duct"]
  },
  {
    id: "q-cns-pns",
    chapterId: "nerve",
    topic: "CNS vs PNS",
    type: "single-choice",
    question: "下列何者最能描述 CNS 與 PNS 的差別？",
    options: [
      { id: "a", label: "CNS 是神經節，PNS 是腦與脊髓" },
      { id: "b", label: "CNS 主要負責整合，PNS 主要負責傳入傳出連結" },
      { id: "c", label: "CNS 只包含運動神經，PNS 只包含感覺神經" },
      { id: "d", label: "兩者沒有結構差異，只是名稱不同" }
    ],
    correctAnswer: ["b"],
    explanation:
      "CNS 包含腦與脊髓，負責整合；PNS 包含腦神經、脊神經與神經節等，負責連接周邊。",
    difficulty: "easy",
    tags: ["nerve", "CNS", "PNS"]
  },
  {
    id: "q-afferent-efferent",
    chapterId: "nerve",
    topic: "Afferent vs Efferent",
    type: "single-choice",
    question: "哪一個敘述正確？",
    options: [
      { id: "a", label: "Afferent 將訊息送往效應器" },
      { id: "b", label: "Efferent 將感覺帶回中樞" },
      { id: "c", label: "Afferent 將訊息帶向中樞，efferent 將命令送出" },
      { id: "d", label: "兩者都只存在於交感神經" }
    ],
    correctAnswer: ["c"],
    explanation: "afferent 是傳入，efferent 是傳出，是神經系統的基本方向概念。",
    difficulty: "easy",
    tags: ["afferent", "efferent"]
  },
  {
    id: "q-autonomic-balance",
    chapterId: "nerve",
    topic: "Sympathetic vs Parasympathetic",
    type: "multiple-choice",
    question: "哪些描述較符合副交感神經作用？",
    options: [
      { id: "a", label: "迷走神經參與" },
      { id: "b", label: "促進休息與消化" },
      { id: "c", label: "普遍增加心跳速率" },
      { id: "d", label: "對內臟調節重要" }
    ],
    correctAnswer: ["a", "b", "d"],
    explanation:
      "副交感偏向 rest-and-digest，迷走神經是代表性輸出；增加心跳較偏交感作用。",
    difficulty: "medium",
    tags: ["parasympathetic", "vagus"]
  }
];
