import { type AtlasImage } from "@/types";

export const atlasImages: AtlasImage[] = [
  {
    id: "atlas-heart-overview",
    title: "Canine Heart Overview",
    chapterId: "heart",
    imageUrl: "/atlas/heart-overview.svg",
    annotations: [
      {
        id: "heart-aorta",
        labelZh: "主動脈",
        labelEn: "Aorta",
        abbreviation: "Ao",
        x: 65,
        y: 24,
        description: "將含氧血由左心室送往全身的主幹動脈。",
        relatedChapterId: "heart"
      },
      {
        id: "heart-right-atrium",
        labelZh: "右心房",
        labelEn: "Right Atrium",
        abbreviation: "RA",
        x: 33,
        y: 46,
        description: "接受全身靜脈回流的腔室。",
        relatedChapterId: "heart"
      },
      {
        id: "heart-left-ventricle",
        labelZh: "左心室",
        labelEn: "Left Ventricle",
        abbreviation: "LV",
        x: 58,
        y: 67,
        description: "壁厚較大，負責將血液送入體循環。",
        relatedChapterId: "heart"
      }
    ]
  },
  {
    id: "atlas-aortic-branches",
    title: "Aortic Arch and Major Arteries",
    chapterId: "artery",
    imageUrl: "/atlas/aortic-branches.svg",
    annotations: [
      {
        id: "arch-brachio",
        labelZh: "頭臂幹",
        labelEn: "Brachiocephalic Trunk",
        abbreviation: "BT",
        x: 47,
        y: 29,
        description: "主動脈弓的重要分支，供應頭頸與前肢相關區域。",
        relatedChapterId: "artery"
      },
      {
        id: "arch-left-subclavian",
        labelZh: "左鎖骨下動脈",
        labelEn: "Left Subclavian Artery",
        abbreviation: "LSA",
        x: 68,
        y: 42,
        description: "前肢與肩帶灌流的重要上游。",
        relatedChapterId: "artery"
      }
    ]
  },
  {
    id: "atlas-venous-return",
    title: "Major Venous Return",
    chapterId: "vein",
    imageUrl: "/atlas/venous-return.svg",
    annotations: [
      {
        id: "vein-cvc",
        labelZh: "前腔靜脈",
        labelEn: "Cranial Vena Cava",
        abbreviation: "CrVC",
        x: 52,
        y: 32,
        description: "彙整頭頸與前肢等區域的靜脈回流。",
        relatedChapterId: "vein"
      },
      {
        id: "vein-azygos",
        labelZh: "奇靜脈",
        labelEn: "Azygos Vein",
        abbreviation: "Az",
        x: 78,
        y: 20,
        description: "胸壁回流的重要靜脈幹，具物種差異。",
        relatedChapterId: "vein"
      }
    ]
  },
  {
    id: "atlas-lymph-flow",
    title: "Lymphatic Flow Map",
    chapterId: "lymph",
    imageUrl: "/atlas/lymph-flow.svg",
    annotations: [
      {
        id: "lymph-node",
        labelZh: "淋巴結",
        labelEn: "Lymph Node",
        abbreviation: "LN",
        x: 41,
        y: 54,
        description: "淋巴過濾與免疫反應的重要站點。",
        relatedChapterId: "lymph"
      },
      {
        id: "lymph-duct",
        labelZh: "胸導管",
        labelEn: "Thoracic Duct",
        abbreviation: "TD",
        x: 66,
        y: 27,
        description: "全身最大淋巴管，將淋巴導回大靜脈。",
        relatedChapterId: "lymph"
      }
    ]
  },
  {
    id: "atlas-peripheral-nerves",
    title: "Peripheral Nerve Pathways",
    chapterId: "nerve",
    imageUrl: "/atlas/peripheral-nerves.svg",
    annotations: [
      {
        id: "nerve-vagus",
        labelZh: "迷走神經",
        labelEn: "Vagus Nerve",
        abbreviation: "CN X",
        x: 46,
        y: 24,
        description: "副交感調節的重要腦神經，與心肺消化系統關係密切。",
        relatedChapterId: "nerve"
      },
      {
        id: "nerve-brachial",
        labelZh: "臂神經叢",
        labelEn: "Brachial Plexus",
        abbreviation: "BP",
        x: 34,
        y: 64,
        description: "前肢主要神經叢，整合多條脊神經分支。",
        relatedChapterId: "nerve"
      }
    ]
  }
];
