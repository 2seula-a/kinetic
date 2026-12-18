export const journals = [
  { id: "find-your-pace", publishedAt: "2026-11-24", category: "running", title: "나만의 페이스를 찾는 법", eyebrow: "RUNNING JOURNAL", image: "running.webp", summary: "기록보다 오래 달리게 하는 페이스 감각과 호흡에 관하여.", body: ["좋은 페이스는 숫자 하나로 정해지지 않습니다. 오늘의 컨디션과 지형, 함께 달리는 사람에 따라 달라집니다.", "짧은 문장으로 대화할 수 있는 속도에서 시작해 호흡과 보폭을 관찰해 보세요. 꾸준함은 가장 강력한 훈련입니다."] },
  { id: "recovery-is-training", publishedAt: "2026-11-21", category: "lifestyle", title: "회복도 훈련이다", eyebrow: "WELLNESS JOURNAL", image: "lifestyle.webp", summary: "더 잘 움직이기 위해 제대로 쉬는 방법을 살펴봅니다.", body: ["회복은 운동하지 않는 시간이 아니라 다음 움직임을 준비하는 과정입니다.", "수면, 수분, 가벼운 산책과 스트레칭을 루틴에 포함하면 훈련의 밀도를 오래 유지할 수 있습니다."] },
  { id: "strength-basics", publishedAt: "2026-11-18", category: "training", title: "근력 루틴을 꾸준히 하는 법", eyebrow: "TRAINING JOURNAL", image: "training.webp", summary: "짧은 루틴으로 시작해 운동 빈도를 유지하는 방법.", body: ["처음에는 반복 횟수보다 편안하게 조절할 수 있는 동작을 고르세요.", "요일과 시간을 정하고, 그날 한 동작을 기록해 다음 운동을 준비해 보세요."] },
];

export const journalCategories = ["running", "training", "wellness", "lifestyle", "culture", "people"];
export const journalHeroImage = "lifestyle.webp";

// Draft dates and copy are for the magazine layout preview.
const drafts = [
  ["joy-of-running","running","달리는 즐거움","기록을 잠시 내려놓고 달리는 감각에 집중해 봅니다.","2026-12-10",["늘 달리던 길을 반대로 돌아보거나, 신호등이 적은 길을 골라 천천히 달려 보세요. 익숙한 동네도 달리는 순서를 바꾸면 새롭게 보입니다.","기록 대신 기억에 남은 풍경을 한 줄 적어 보세요. 오늘의 달리기를 떠올릴 단서가 됩니다."]],
  ["small-steady-changes","training","꾸준함이 만드는 변화","다시 시작하기 쉬운 운동 계획을 생각해 봅니다.","2026-12-09",["한 주의 계획을 세울 때 두 번은 반드시 하겠다고 정하기보다, 언제 어디에서 시작할지 적어 보세요. 운동복을 미리 챙겨 두는 것처럼 준비를 줄이는 것도 방법입니다.","계획에 못 미친 날이 있으면 무엇이 어려웠는지 살펴보세요. 시간을 줄이거나 장소를 바꾸면 보다 현실적인 계획이 될 수 있습니다."]],
  ["start-before-perfect","training","운동의 시작은 완벽함이 아니다","지금 할 수 있는 작은 동작으로 운동을 시작합니다.","2026-12-08",["정해 둔 순서가 길게 느껴지는 날에는 익숙한 동작 하나부터 시작해 보세요. 그날 몸 상태에 따라 이어가거나 쉬어도 됩니다.","다음 운동을 준비할 때는 잘한 점과 바꾸고 싶은 점을 한 가지씩 적어 보세요."]],
  ["listen-to-your-body","wellness","몸의 신호에 귀 기울이는 법","운동 전후의 느낌을 살피고 오늘의 강도를 조절합니다.","2026-12-07",["운동을 시작하기 전 잠을 어떻게 잤는지, 몸을 가볍게 움직일 때 어떤 느낌인지 확인해 보세요. 계획한 강도에 얽매일 필요는 없습니다.","운동 후에는 편했던 동작과 불편했던 동작을 기록해 두세요. 통증이 느껴지는 동작은 멈추고, 증상이 계속되면 전문가에게 상담을 받으세요."]],
  ["movement-in-everyday","lifestyle","움직임이 일상이 되는 순간","일과 사이에 몸을 움직일 작은 시간을 찾아봅니다.","2026-12-06",["산책할 시간이 따로 나지 않는다면 점심을 먹고 평소보다 한 블록 더 걸어 보세요. 자주 다니는 길에서 잠깐이어도 괜찮습니다.","꾸준히 이어가기 쉬운 시간과 장소를 하나 골라 보세요. 다음 날에도 같은 자리에서 시작할 수 있습니다."]],
  ["between-sport-and-life","lifestyle","운동과 일상의 경계를 허물다","운동의 즐거움을 일상적인 약속에 더해 봅니다.","2026-12-05",["친구와 만나는 날 카페에 가기 전에 가까운 공원을 함께 걸어 보세요. 움직임을 위해 하루의 모든 일정을 바꿀 필요는 없습니다.","옷과 장비를 고를 때도 특별한 날을 기다리기보다 내가 자주 걷고 움직이는 상황부터 떠올려 보세요."]],
  ["new-running-culture","culture","새로운 러닝 문화","함께 달리는 모임에서 처음 만난 사람을 맞이하는 법을 생각합니다.","2026-12-04",["출발 전에 오늘 달릴 거리와 예상 페이스, 중간에 쉬어 갈 장소를 공유해 보세요. 처음 온 사람도 자신에게 맞는 흐름을 선택하기 쉬워집니다.","누군가 속도를 낮추고 싶다고 말할 때 자연스럽게 반응하는 분위기가 좋은 출발점입니다."]],
  ["sport-beyond-records","culture","기록을 넘어서는 스포츠","시간과 거리에 담기지 않는 운동의 경험을 돌아봅니다.","2026-12-03",["운동을 마친 뒤 기록을 보기 전에 오늘 어떤 장면이 좋았는지 떠올려 보세요. 처음 지나 본 길이나 함께 나눈 대화가 기억에 남을 수도 있습니다.","다음 목표를 정할 때 숫자와 함께 해 보고 싶은 경험도 하나 적어 보세요."]],
  ["why-we-run-together","people","함께 달리는 이유","동료와 같은 길을 달릴 때 생기는 작은 약속에 관한 글입니다.","2026-12-02",["함께 달리기 전에 서로 어떤 속도로 가고 싶은지 이야기해 보세요. 대화가 가능한 구간과 조용히 달리고 싶은 구간을 나눌 수도 있습니다.","먼저 도착하더라도 돌아서 함께 마무리하고 싶은 날이 있습니다. 그런 선택도 각자의 달리기를 만듭니다."]],
  ["different-speeds-same-direction","people","서로 다른 속도, 같은 방향","페이스가 다른 사람들이 함께 움직이는 방법을 살핍니다.","2026-12-01",["같은 출발점에서 각자의 속도로 출발한 뒤 정해 둔 장소에서 다시 만나는 방법을 써 보세요. 속도를 맞추지 않아도 하나의 코스를 공유할 수 있습니다.","다음 모임에서는 접근하기 편한 장소와 쉬기 좋은 지점을 함께 정해 보세요."]],
];

const draftCovers = {
  "joy-of-running": "images/JOURNAL/KINETIC_JOURNAL_STORY_01.webp",
  "small-steady-changes": "images/JOURNAL/KINETIC_JOURNAL_STORY_02.webp",
  "start-before-perfect": "images/JOURNAL/KINETIC_JOURNAL_STORY_03.webp",
  "listen-to-your-body": "images/JOURNAL/KINETIC_JOURNAL_STORY_04.webp",
  "movement-in-everyday": "images/JOURNAL/KINETIC_JOURNAL_STORY_05.webp",
  "between-sport-and-life": "images/JOURNAL/KINETIC_JOURNAL_STORY_06.webp",
  "new-running-culture": "images/JOURNAL/KINETIC_JOURNAL_STORY_07.webp",
  "sport-beyond-records": "images/JOURNAL/KINETIC_JOURNAL_STORY_08.webp",
  "why-we-run-together": "images/JOURNAL/KINETIC_JOURNAL_STORY_09.webp",
  "different-speeds-same-direction": "images/JOURNAL/KINETIC_JOURNAL_STORY_10.webp",
};

export const journalStories = [
  ...journals.map((story) => ({
    ...story,
    category: story.id === "recovery-is-training" ? "wellness" : story.category,
    readingMinutes: 1,
    featured: story.id === "find-your-pace",
    ...(story.id === "recovery-is-training" && {
      cover: { path: "images/JOURNAL/KINETIC_JOURNAL_STORY_11.webp", alt: "" },
    }),
    ...(story.id === "strength-basics" && {
      cover: { path: "images/JOURNAL/KINETIC_JOURNAL_STORY_12.webp", alt: "" },
    }),
    ...(story.id === "find-your-pace" && {
      cover: {
        path: "images/JOURNAL/KINETIC_JOURNAL_RUNNING_RECOVERY.webp",
        alt: "러닝을 마치고 무릎을 짚은 채 숨을 고르는 러너",
      },
    }),
    highlight: story.body[1],
  })),
  ...drafts.map(([id, category, title, summary, publishedAt, body]) => ({
    id, category, title, summary, publishedAt, body, image: null,
    cover: { path: draftCovers[id], alt: "" },
    eyebrow: `${category.toUpperCase()} JOURNAL`,
    readingMinutes: 1, featured: false, draft: true,
  })),
];
