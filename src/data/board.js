export const boardCategories = {
  running: "러닝", training: "트레이닝", lifestyle: "라이프스타일",
  proof: "운동 인증", free: "자유게시판",
};

const examples = [
  ["running","오늘 드디어 첫 5km 완주했습니다!","새벽보폭","처음 2km는 걷기를 섞었어요. 속도를 낮추고 끝까지 움직이니 마지막 1km도 즐길 수 있었습니다."],
  ["proof","20K WEEK 챌린지 완료 인증","트랙민트","주말에 마지막 8km를 채웠습니다. 느린 회복런을 계획에 넣어둔 게 도움이 됐어요."],
  ["running","러닝 초보인데 페이스 조절이 어렵네요.","느린시계","첫 구간에서 너무 빨리 뛰게 됩니다. 다들 출발할 때 어떤 기준으로 속도를 정하시나요?"],
  ["running","야간 러닝할 때 챙겨야 할 것들","라임러너","반사 밴드와 작은 조명을 챙기고, 처음 가는 길은 낮에 미리 확인해 둡니다."],
  ["free","아침 운동 vs 저녁 운동","주말구름","아침에는 일정이 밀리지 않고 저녁에는 몸이 더 잘 풀리네요. 여러분은 어느 쪽이 편한가요?"],
  ["training","코어 운동 루틴 공유합니다.","모션라인","버드독과 데드버그를 천천히 하고 마지막에 짧은 플랭크를 합니다. 반복 횟수보다 자세에 집중해요."],
  ["training","전신 운동 후 회복은 어떻게 하시나요?","스텝로그","다음 날은 가벼운 산책을 하는 편입니다. 회복일에 즐겨 하는 루틴이 있다면 알려주세요."],
  ["proof","오늘의 트레이닝 기록","철봉참새","스쿼트와 푸시업 위주로 짧게 운동했습니다. 지난주보다 자세가 안정적이라 만족해요."],
  ["lifestyle","하루 10분 스트레칭 7일차","모닝라임","아침마다 어깨와 고관절을 가볍게 풀었더니 오래 앉아 있는 날에도 몸이 덜 뻣뻣해요."],
  ["lifestyle","출근 전 30분 걷기 도전","동네한바퀴","하루 먼저 운동화를 현관에 두니 나가기 쉬웠습니다. 이번 주도 같은 시간에 걸어보려고 해요."],
  ["lifestyle","운동을 꾸준히 하는 나만의 방법","잔잔한페이스","바쁜 날에는 10분만 움직이는 것을 목표로 삼아요. 짧은 날도 달력에 기록합니다."],
  ["free","이번 주 운동 목표 공유해요.","오후트랙","이번 주는 산책 두 번과 전신 운동 한 번을 계획했습니다. 여러분의 목표도 궁금해요."],
];

export const samplePosts = examples.map(([category, title, nickname, body], index) => {
  const id = `sample-${index + 1}`;
  const createdAt = new Date(Date.UTC(2026, 10, 24 - index)).toISOString();
  return {
    id, category, title, nickname, body, createdAt, sample: true,
    authorId: null, image: "", likes: [], views: 0,
    comments: index < 3 ? [{
      id: `${id}-comment`, authorId: null, nickname: "함께뛰는봄", sample: true, createdAt,
      body: "경험을 공유해 주셔서 감사합니다. 다음 도전도 응원할게요!",
    }] : [],
  };
});
