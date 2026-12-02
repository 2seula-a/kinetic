export const goodsCategories = ["ALL", "MEN", "WOMEN", "ACCESSORIES"];

const colors = {
  KINETIC: { label: "BLACK / NEON LIME", shades: ["#101010", "#caff00"] },
  NEON: { label: "NEON LIME / BLACK", shades: ["#caff00", "#101010"] },
  BNW: { label: "BLACK / WHITE", shades: ["#101010", "#fff"] },
};

const categories = { M: "MEN", W: "WOMEN", ACC: "ACCESSORIES" };

// Exact filenames from public/images/GOODS. Add only files present in that folder.
export const goodsImageFiles = [
  "BNW_GOODS_ACC.webp",
  "BNW_GOODS_ACC_2.webp",
  "BNW_GOODS_ACC_3.webp",
  "BNW_GOODS_M.webp",
  "BNW_GOODS_M2.webp",
  "BNW_GOODS_M3.webp",
  "BNW_GOODS_W.webp",
  "BNW_GOODS_W2.webp",
  "BNW_GOODS_W3.webp",
  "KINETIC_GOODS_ACC.webp",
  "KINETIC_GOODS_ACC2.webp",
  "KINETIC_GOODS_ACC3.webp",
  "KINETIC_GOODS_M.webp",
  "KINETIC_GOODS_M2.webp",
  "KINETIC_GOODS_M3.webp",
  "KINETIC_GOODS_W.webp",
  "KINETIC_GOODS_W2.webp",
  "KINETIC_GOODS_W3.webp",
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
];

const imagesByProduct = new Map();
for (const file of goodsImageFiles) {
  const match = /^(KINETIC|NEON|BNW)_GOODS_((M|W|ACC)_?\d*)\.webp$/.exec(file);
  if (!match) continue;
  const [, color, suffix, group] = match;
  // ACC_2 and ACC2 use the same category and ordinal; keep the file path verbatim.
  const id = suffix.replace("_", "");
  if (!imagesByProduct.has(id)) imagesByProduct.set(id, { category: categories[group], images: {} });
  imagesByProduct.get(id).images[color] = file;
}

export const goods = products.flatMap(([id, name, label, description, lifestyle]) => {
  const entry = imagesByProduct.get(id);
  if (!entry?.images.KINETIC) return [];
  const variants = Object.entries(colors).flatMap(([key, color]) => (
    entry.images[key] ? [{ key, ...color, file: entry.images[key] }] : []
  ));
  return [{ id, category: entry.category, name, label, description, lifestyle, variants }];
});
