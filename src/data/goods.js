export const goodsCategories = ["ALL", "MEN", "WOMEN", "ACCESSORIES"];

export const rewardTiers = [
  { name: "STARTER", required: 3, gear: "양말, 손목밴드" },
  { name: "ACTIVE", required: 5, gear: "모자, 스포츠 타월, 스포츠 보틀", ids: ["ACC3", "ACC2", "TOWEL_ACC"] },
  { name: "CHALLENGER", required: 10, gear: "러닝 싱글렛, 스포츠 브라", ids: ["M2", "W2"] },
  { name: "PERFORMER", required: 15, gear: "러닝 쇼츠, 4부·9부 레깅스",
    ids: ["M3", "W", "LEGGINGS_4LENGTH_M", "LEGGINGS_9LENGTH_M", "LEGGINGS_4LENGTH_W", "LEGGINGS_9LENGTH_W"] },
  { name: "ELITE", required: 20, gear: "러닝 재킷, 스포츠 더플백", ids: ["M", "W3", "ACC"] },
];

const colors = {
  KINETIC: { label: "BLACK / NEON LIME", shades: ["#101010", "#caff00"] },
  NEON: { label: "NEON LIME / BLACK", shades: ["#caff00", "#101010"] },
  BNW: { label: "BLACK / WHITE", shades: ["#101010", "#fff"] },
};

const categories = { M: "MEN", W: "WOMEN", ACC: "ACCESSORIES" };

// Numbers follow the observed outfit color in each look, not a global sequence.
const lookColors = {
  LOOK01_M: { KINETIC: 3, NEON: 2, BNW: 1 },
  LOOK02_M: { KINETIC: 1, NEON: 2, BNW: 3 },
  LOOK03_M: { KINETIC: 3, NEON: 1, BNW: 2 },
  LOOK01_W: { KINETIC: 3, NEON: 1, BNW: 2 },
  LOOK02_W: { KINETIC: 1, NEON: 2, BNW: 3 },
  LOOK03_W: { KINETIC: 2, NEON: 3, BNW: 1 },
};

const productLooks = {
  M: "LOOK01_M", M2: "LOOK02_M", M3: "LOOK03_M",
  W: "LOOK01_W", W2: "LOOK02_W", W3: "LOOK03_W",
  LEGGINGS_4LENGTH_M: "LOOK02_M", LEGGINGS_9LENGTH_M: "LOOK03_M",
  LEGGINGS_4LENGTH_W: "LOOK02_W", LEGGINGS_9LENGTH_W: "LOOK03_W",
};

const accessoryLooks = {
  ACC: "KINETIC_WEAR_ACC_DUFFEL_BAG.webp",
  ACC2: "KINETIC_WEAR_ACC_BOTTLE_BNW.webp",
  ACC3: "KINETIC_WEAR_ACC_CAP_BNW.webp",
  TOWEL_ACC: "KINETIC_WEAR_ACC_TOWEL.webp",
};

// Exact filenames from public/images/GOODS. Add only files present in that folder.
export const goodsImageFiles = [
  "KINETIC_GOODS_SOCKS_ACC.webp",
  "BNW_GOODS_SOCKS_ACC.webp",
  "KINETIC_GOODS_WRISTBAND_ACC.webp",
  "BNW_GOODS_WRISTBAND_ACC.webp",
  "KINETIC_GOODS_TOWEL_ACC_FLAT.webp",
  "BNW_GOODS_TOWEL_ACC_FLAT.webp",
  "BNW_GOODS_ACC.webp",
  "BNW_GOODS_ACC_2.webp",
  "BNW_GOODS_ACC_3.webp",
  "BNW_GOODS_LEGGINGS_4LENGTH_M.webp",
  "BNW_GOODS_LEGGINGS_4LENGTH_W.webp",
  "BNW_GOODS_LEGGINGS_9LENGTH_M.webp",
  "BNW_GOODS_LEGGINGS_9LENGTH_W.webp",
  "BNW_GOODS_M.webp",
  "BNW_GOODS_M2.webp",
  "BNW_GOODS_M3.webp",
  "BNW_GOODS_W.webp",
  "BNW_GOODS_W2.webp",
  "BNW_GOODS_W3.webp",
  "KINETIC_GOODS_ACC.webp",
  "KINETIC_GOODS_ACC2.webp",
  "KINETIC_GOODS_ACC3.webp",
  "KINETIC_GOODS_LEGGINGS_4LENGTH_M.webp",
  "KINETIC_GOODS_LEGGINGS_4LENGTH_W.webp",
  "KINETIC_GOODS_LEGGINGS_9LENGTH_M.webp",
  "KINETIC_GOODS_LEGGINGS_9LENGTH_W.webp",
  "KINETIC_GOODS_M.webp",
  "KINETIC_GOODS_M2.webp",
  "KINETIC_GOODS_M3.webp",
  "KINETIC_GOODS_W.webp",
  "KINETIC_GOODS_W2.webp",
  "KINETIC_GOODS_W3.webp",
  "NEON_GOODS_LEGGINGS_4LENGTH_M.webp",
  "NEON_GOODS_LEGGINGS_4LENGTH_W.webp",
  "NEON_GOODS_LEGGINGS_9LENGTH_M.webp",
  "NEON_GOODS_LEGGINGS_9LENGTH_W.webp",
  "NEON_GOODS_M.webp",
  "NEON_GOODS_M2.webp",
  "NEON_GOODS_M3.webp",
  "NEON_GOODS_W.webp",
  "NEON_GOODS_W2.webp",
  "NEON_GOODS_W3.webp",
];

const products = [
  ["M","MEN’S RUN JACKET","남성용 러닝 재킷","후드와 풀집업, 지퍼 포켓을 갖춘 러닝 재킷.",0],
  ["M2","MEN’S RUN SINGLET","남성용 러닝 싱글릿","민소매 실루엣과 배색 트리밍.",2],
  ["M3","MEN’S RUN SHORTS","남성용 러닝 쇼츠","옆트임과 조절형 허리 끈을 갖춘 러닝 쇼츠.",0],
  ["W","WOMEN’S RUN SHORTS","여성용 러닝 쇼츠","곡선형 밑단과 조절형 허리 끈.",2],
  ["W2","WOMEN’S RACERBACK SPORTS BRA","여성용 레이서백 스포츠 브라","레이서백과 넓은 밑단 밴드 디자인.",1],
  ["W3","WOMEN’S RUN JACKET","여성용 러닝 재킷","후드와 지퍼 포켓, 조절형 밑단 디자인.",3],
  ["ACC","SPORT DUFFEL","스포츠 더플백","손잡이와 숄더 스트랩을 갖춘 운동 가방.",3],
  ["ACC2","SPORT BOTTLE","스포츠 보틀","손잡이가 있는 캡과 잡기 쉬운 본체.",3],
  ["ACC3","RUN CAP","러닝 캡","곡선형 챙과 통기 구멍 디테일.",0],
  ["LEGGINGS_4LENGTH_M", "MEN’S SHORT TIGHTS", "남성용 4부 레깅스", "허벅지 중간까지 오는 짧은 기장의 레깅스.", 0],
  ["LEGGINGS_9LENGTH_M", "MEN’S LONG TIGHTS", "남성용 9부 레깅스", "발목 가까이 내려오는 긴 기장의 레깅스.", 0],
  ["LEGGINGS_4LENGTH_W", "WOMEN’S SHORT LEGGINGS", "여성용 4부 레깅스", "허벅지 중간까지 오는 짧은 기장의 레깅스.", 1],
  ["LEGGINGS_9LENGTH_W", "WOMEN’S LONG LEGGINGS", "여성용 9부 레깅스", "발목 가까이 내려오는 긴 기장의 레깅스.", 1],
  ["SOCKS_ACC", "SPORTS SOCKS", "스포츠 양말", "러닝과 트레이닝을 위한 스포츠 양말."],
  ["WRISTBAND_ACC", "WRISTBAND", "스포츠 손목밴드", "운동 중 땀을 관리하기 위한 스포츠 손목밴드."],
  ["TOWEL_ACC", "SPORTS TOWEL", "스포츠 타월", "운동 중과 운동 후에 사용하는 키네틱 스포츠 타월."],
];

const imagesByProduct = new Map();
for (const file of goodsImageFiles) {
  const match = /^(KINETIC|NEON|BNW)_GOODS_(.+)\.webp$/.exec(file);
  if (!match) continue;
  const [, color, suffix] = match;
  const id = suffix.replace(/^(ACC)_(\d+)$/, "$1$2").replace(/_ACC_FLAT$/, "_ACC");
  const group = id.match(/^(M|W|ACC)\d*$/)?.[1] ?? id.match(/_(M|W|ACC)$/)?.[1];
  const category = categories[group];
  if (!category) continue;
  if (!imagesByProduct.has(id)) imagesByProduct.set(id, { category, images: {} });
  imagesByProduct.get(id).images[color] = file;
}

export const goods = products.flatMap(([id, name, label, description]) => {
  const entry = imagesByProduct.get(id);
  if (!entry?.images.KINETIC) return [];
  const variants = Object.entries(colors).flatMap(([key, color]) => {
    const file = entry.images[key];
    if (!file) return [];
    const look = productLooks[id];
    const number = lookColors[look]?.[key];
    const fitPath = number ? `images/wearing/${look} (${number}).webp` : null;
    return [{ key, ...color, file, fitPath }];
  });
  const representativeFitPath = accessoryLooks[id] ? `images/wearing/${accessoryLooks[id]}` : null;
  const reward = rewardTiers.find((tier) => tier.ids?.includes(id)) ?? null;
  return [{ id, category: entry.category, name, label, description, representativeFitPath, variants, reward }];
});
