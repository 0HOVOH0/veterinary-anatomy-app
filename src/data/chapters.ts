import { type Chapter } from "@/types";

export const chapters: Chapter[] = [
  {
    id: "heart",
    titleZh: "心臟",
    titleEn: "Heart",
    category: "heart",
    summary:
      "整合犬心臟的位置、血流方向、傳導系統與自律神經支配，作為脈管學複習的核心起點。",
    keyTerms: [
      "blood circulation",
      "systemic circulation",
      "pulmonary circulation",
      "portal circulation",
      "coronary circulation",
      "cardiac conduction"
    ],
    importantPoints: [
      "心臟同時驅動體循環與肺循環。",
      "冠狀循環負責供應心肌本身的血液。",
      "傳導系統順序與 ECG 基本概念常被一起出題。",
      "迷走神經與交感神經對心跳速率有相反調節作用。"
    ],
    relatedImages: ["atlas-heart-overview"],
    topics: [
      {
        id: "heart-circulation",
        titleZh: "血液循環總覽",
        titleEn: "Blood Circulation Overview",
        explanation:
          "血液由右心進入肺循環進行氣體交換，再回到左心進入體循環，並透過門脈與冠狀循環形成重要的局部功能回路。",
        keyTerms: ["venous return", "oxygenation", "left ventricle", "right ventricle"],
        takeaways: [
          "右心處理缺氧血，左心輸送含氧血。",
          "體循環供應全身組織，肺循環負責氣體交換。",
          "肝門脈循環先進入肝臟再回到後腔靜脈。"
        ],
        examFocus: [
          "系統循環與肺循環的起點終點。",
          "門脈循環與一般靜脈回流差異。"
        ]
      },
      {
        id: "heart-position",
        titleZh: "犬心位置與傳導",
        titleEn: "Position of Canine Heart and Conduction",
        explanation:
          "犬心位於中縱膈內，心尖偏左；竇房結、房室結、希氏束與浦肯野纖維構成傳導軸，決定心房與心室的收縮節律。",
        keyTerms: ["SA node", "AV node", "His bundle", "Purkinje fibers"],
        takeaways: [
          "犬心通常位於第 3 到第 6 肋間附近。",
          "竇房結是主要節律起搏點。",
          "房室結延遲讓心室有足夠充盈時間。"
        ],
        examFocus: [
          "傳導順序與功能。",
          "自律神經如何改變心跳與收縮力。"
        ]
      }
    ]
  },
  {
    id: "artery",
    titleZh: "動脈",
    titleEn: "Artery",
    category: "artery",
    summary:
      "整理主動脈及其主要分支、動脈壁構造與頭頸胸腹四肢的分布邏輯，建立由中心到周邊的血流地圖。",
    keyTerms: [
      "arterial wall",
      "ascending aorta",
      "aortic arch",
      "thoracic aorta",
      "abdominal aorta",
      "subclavian artery"
    ],
    importantPoints: [
      "動脈壁由內膜、中膜、外膜構成。",
      "主動脈弓分支是定位與考題熱點。",
      "胸主動脈與腹主動脈的分支命名依區域有規律。",
      "外髂動脈與內髂動脈分別偏向肢體與骨盆器官供血。"
    ],
    relatedImages: ["atlas-aortic-branches"],
    topics: [
      {
        id: "artery-wall",
        titleZh: "動脈壁與主動脈分區",
        titleEn: "Arterial Wall and Aorta Segments",
        explanation:
          "大型動脈具彈性層以緩衝壓力，小型肌性動脈則以平滑肌調節灌流；主動脈可依解剖位置區分為升主動脈、弓部、胸主動脈與腹主動脈。",
        keyTerms: ["tunica intima", "tunica media", "tunica externa", "elastic artery"],
        takeaways: [
          "中膜是調節血管張力的關鍵。",
          "升主動脈先發出冠狀動脈，再進入主動脈弓。"
        ],
        examFocus: [
          "主動脈分區與各段代表分支。",
          "內中外膜的功能差異。"
        ]
      },
      {
        id: "artery-distribution",
        titleZh: "區域性動脈分布",
        titleEn: "Regional Arterial Distribution",
        explanation:
          "從頭頸、胸腔、前肢到腹腔與後肢，動脈分支呈現由近端主幹向遠端分流的規則，掌握命名層級即可快速定位。",
        keyTerms: ["common carotid", "axillary", "external iliac", "median sacral"],
        takeaways: [
          "鎖骨下動脈是前肢灌流的重要上游。",
          "外髂動脈延續為後肢主要供血主幹。"
        ],
        examFocus: [
          "主動脈弓與鎖骨下動脈分支。",
          "頭頸與四肢動脈走向。"
        ]
      }
    ]
  },
  {
    id: "vein",
    titleZh: "靜脈系統",
    titleEn: "Venous System",
    category: "vein",
    summary:
      "聚焦靜脈回流、腔靜脈、奇靜脈與物種差異，幫助學生辨識與動脈相對應但不完全對稱的回流路徑。",
    keyTerms: [
      "cranial vena cava",
      "caudal vena cava",
      "azygos vein",
      "brachiocephalic vein",
      "capillary plexus"
    ],
    importantPoints: [
      "靜脈壁較薄，壓力低，回流常仰賴瓣膜與周圍肌肉幫助。",
      "前腔靜脈與臂頭靜脈匯流位置常被拿來比較。",
      "奇靜脈的左右側型態有物種差異。"
    ],
    relatedImages: ["atlas-venous-return"],
    topics: [
      {
        id: "vein-overview",
        titleZh: "動靜脈交會與毛細血管叢",
        titleEn: "Artery-Vein Junction and Capillary Plexus",
        explanation:
          "血液由小動脈進入毛細血管叢，再進入小靜脈回流；在某些區域，動靜脈吻合可快速改變局部血流與散熱。",
        keyTerms: ["venule", "arteriole", "AV anastomosis", "capillary plexus"],
        takeaways: [
          "毛細血管是物質交換主戰場。",
          "動靜脈吻合可繞過毛細血管網。"
        ],
        examFocus: [
          "capillary plexus 與 arteriovenous anastomosis 差異。",
          "微循環中動脈與靜脈的功能分工。"
        ]
      },
      {
        id: "vein-major-trunks",
        titleZh: "主要靜脈幹與物種差異",
        titleEn: "Major Venous Trunks and Species Differences",
        explanation:
          "前腔靜脈、後腔靜脈與奇靜脈是回流骨架；不同動物在前腔靜脈數目與奇靜脈主側上可能不同。",
        keyTerms: ["cranial vena cava", "caudal vena cava", "azygos", "brachiocephalic"],
        takeaways: [
          "臂頭靜脈匯集頭頸與前肢回流。",
          "後腔靜脈回收腹腔、骨盆與後肢靜脈血。"
        ],
        examFocus: [
          "前腔靜脈主要支流。",
          "不同物種的前腔靜脈與奇靜脈型態。"
        ]
      }
    ]
  },
  {
    id: "lymph",
    titleZh: "淋巴系統",
    titleEn: "Lymphatic System",
    category: "lymph",
    summary:
      "從淋巴毛細管、淋巴結到胸導管與乳糜池，建立淋巴回流的方向感，並強調免疫與組織液平衡。",
    keyTerms: [
      "lymph capillary",
      "lymph node",
      "thoracic duct",
      "cisterna chyli",
      "afferent vessel",
      "efferent vessel"
    ],
    importantPoints: [
      "淋巴流向由組織間液回收開始，最後回到大靜脈。",
      "輸入淋巴管多，輸出淋巴管少是淋巴結的典型結構。",
      "中樞神經系統等某些組織缺乏典型淋巴毛細網。"
    ],
    relatedImages: ["atlas-lymph-flow"],
    topics: [
      {
        id: "lymph-microstructure",
        titleZh: "淋巴微結構",
        titleEn: "Lymphatic Microstructure",
        explanation:
          "淋巴毛細管收集組織液，經由網狀淋巴毛細系統進入較大淋巴管，再透過淋巴結進行過濾與免疫監控。",
        keyTerms: ["rete lymphocapillare", "sinus", "afferent", "efferent"],
        takeaways: [
          "輸入管將淋巴帶入淋巴結，輸出管將其帶離。",
          "淋巴竇提供流動與過濾空間。"
        ],
        examFocus: [
          "afferent 與 efferent 方向。",
          "淋巴結內部流向與功能。"
        ]
      },
      {
        id: "lymph-circulation",
        titleZh: "淋巴循環流向",
        titleEn: "Lymph Circulation Flow",
        explanation:
          "腹腔與後軀幹淋巴多先匯入乳糜池，再進入胸導管，最終注入大靜脈近心端；掌握由周邊到中央的流向即可建立答題框架。",
        keyTerms: ["cisterna chyli", "thoracic duct", "venous angle"],
        takeaways: [
          "胸導管是全身最大淋巴管。",
          "不是所有組織都有典型淋巴毛細網。"
        ],
        examFocus: [
          "乳糜池與胸導管的銜接。",
          "沒有淋巴毛細網的組織。"
        ]
      }
    ]
  },
  {
    id: "nerve",
    titleZh: "周邊神經系統",
    titleEn: "Nervous System",
    category: "nerve",
    summary:
      "以 CNS 與 PNS 分界、體神經與自律神經、腦神經與脊神經叢為主軸，幫助學生把神經控制與脈管調節連結起來。",
    keyTerms: [
      "CNS",
      "PNS",
      "somatic",
      "autonomic",
      "afferent",
      "efferent",
      "vagus",
      "brachial plexus"
    ],
    importantPoints: [
      "傳入與傳出的方向是神經題目的底層判斷。",
      "交感與副交感系統對心臟與血管張力有相反作用。",
      "迷走神經是臨床與生理整合的重要主角。"
    ],
    relatedImages: ["atlas-peripheral-nerves"],
    topics: [
      {
        id: "nerve-organization",
        titleZh: "CNS / PNS 與體神經 / 自律神經",
        titleEn: "CNS-PNS and Somatic-Autonomic Organization",
        explanation:
          "中樞神經系統負責整合，周邊神經系統負責傳遞；周邊又可分為體神經與自律神經，分別控制隨意運動與內臟調節。",
        keyTerms: ["somatic", "autonomic", "ganglion", "cranial nerve", "spinal nerve"],
        takeaways: [
          "體神經偏向骨骼肌控制。",
          "自律神經偏向平滑肌、心肌與腺體。"
        ],
        examFocus: [
          "CNS 與 PNS 的構成。",
          "ganglion 與 nucleus 的概念比較。"
        ]
      },
      {
        id: "nerve-autonomic",
        titleZh: "交感、副交感與神經叢",
        titleEn: "Sympathetic, Parasympathetic and Plexuses",
        explanation:
          "交感系統偏向應激與動員，副交感系統偏向休息與消化；臂神經叢與腰薦神經叢則整合四肢神經分支。",
        keyTerms: ["sympathetic", "parasympathetic", "vagus nerve", "lumbosacral plexus"],
        takeaways: [
          "迷走神經是副交感的重要輸出。",
          "臂神經叢供應前肢，腰薦神經叢供應後肢。"
        ],
        examFocus: [
          "afferent vs efferent。",
          "交感與副交感對器官的功能差異。"
        ]
      }
    ]
  }
];
