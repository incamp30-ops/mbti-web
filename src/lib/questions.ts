export type Question = {
  id: number;
  text: string;
  dimension: "EI" | "SN" | "TF" | "JP";
  direction: 1 | -1; // 1 for first letter (E, S, T, J), -1 for second (I, N, F, P)
};

export const questions: Question[] = [
  // E vs I
  { id: 1, text: "많은 사람들과 시간을 보낸 후에 에너지를 얻는다.", dimension: "EI", direction: 1 },
  { id: 2, text: "생각을 혼자 정리하기보다 말하면서 정리하는 편이다.", dimension: "EI", direction: 1 },
  { id: 3, text: "시끄러운 파티보다 집에서의 조용한 저녁을 선호한다.", dimension: "EI", direction: -1 },
  { id: 4, text: "새로운 사람에게 먼저 말을 거는 것이 어렵지 않다.", dimension: "EI", direction: 1 },
  { id: 5, text: "에너지를 충전하기 위해 혼자만의 시간이 필요하다.", dimension: "EI", direction: -1 },
  
  // S vs N
  { id: 6, text: "미래의 가능성보다 현재의 현실에 더 집중한다.", dimension: "SN", direction: 1 }, // S
  { id: 7, text: "이론보다는 실제 경험을 더 신뢰한다.", dimension: "SN", direction: 1 }, // S
  { id: 8, text: "종종 생각에 잠겨 공상하는 것을 즐긴다.", dimension: "SN", direction: -1 }, // N
  { id: 9, text: "자유로운 방식보다 명확한 지침이 있는 업무를 선호한다.", dimension: "SN", direction: 1 }, // S
  { id: 10, text: "추상적인 개념이나 의미에 대해 토론하는 것을 좋아한다.", dimension: "SN", direction: -1 }, // N

  // T vs F
  { id: 11, text: "결정을 내릴 때 감정보다 논리와 사실을 우선시한다.", dimension: "TF", direction: 1 }, // T
  { id: 12, text: "현실적인 조언보다는 정서적인 지지를 먼저 해주는 편이다.", dimension: "TF", direction: -1 }, // F
  { id: 13, text: "화합과 조화보다는 공정함과 정의가 더 중요하다고 생각한다.", dimension: "TF", direction: 1 }, // T
  { id: 14, text: "나의 행동이 다른 사람의 감정에 미칠 영향을 자주 걱정한다.", dimension: "TF", direction: -1 }, // F
  { id: 15, text: "사람들로부터 따뜻하고 공감 능력이 뛰어나다는 평가를 받는다.", dimension: "TF", direction: -1 }, // F

  // J vs P
  { id: 16, text: "프로젝트를 시작하기 전에 세부적인 계획을 세우는 것을 선호한다.", dimension: "JP", direction: 1 }, // J
  { id: 17, text: "상황 변화에 따라 즉흥적으로 대처하는 것이 편하다.", dimension: "JP", direction: -1 }, // P
  { id: 18, text: "내 주변 공간은 항상 정리정돈이 잘 되어 있다.", dimension: "JP", direction: 1 }, // J
  { id: 19, text: "일을 마감 직전까지 미루는 경향이 있다.", dimension: "JP", direction: -1 }, // P
  { id: 20, text: "일상 생활에서 규칙과 루틴을 따르는 것을 좋아한다.", dimension: "JP", direction: 1 }, // J
];
