export interface MbtiProfile {
  title: string;
  description: string; // Short summary
  traits: string[];    // Keywords
  strengths: string[];
  weaknesses: string[];
  best_jobs: string[];
  good_match: string[]; // Compatible types
  bad_match: string[];  // Clashing types
}

export const mbtiData: Record<string, MbtiProfile> = {
  // Analysts
  INTJ: {
    title: "용의주도한 전략가",
    description: "상상력이 풍부하며 철두철미한 계획을 세우는 전략가형.",
    traits: ["전략적", "논리적", "독립적"],
    strengths: ["높은 지적 능력", "전략적 사고", "결단력"],
    weaknesses: ["오만함", "지나친 분석", "타인에 대한 판단"],
    best_jobs: ["시스템 아키텍트", "전략가", "과학자"],
    good_match: ["ENFP", "ENTP"],
    bad_match: ["ESFJ", "ISFJ"]
  },
  INTP: {
    title: "논리적인 사색가",
    description: "끊임없이 새로운 지식에 목말라하는 혁신가형.",
    traits: ["호기심", "논리적", "추상적"],
    strengths: ["분석력", "독창성", "개방적 사고"],
    weaknesses: ["현실 감각 부족", "둔감함", "쉽게 불만족"],
    best_jobs: ["교수", "연구원", "프로그래머"],
    good_match: ["ENTJ", "ESTJ"],
    bad_match: ["ESFJ", "ISFJ"]
  },
  ENTJ: {
    title: "대담한 통솔자",
    description: "대담하고 상상력이 풍부하며 강력한 리더십을 갖춘 통솔자형.",
    traits: ["리더쉽", "자신감", "결단력"],
    strengths: ["효율성", "에너지 넘침", "자신감"],
    weaknesses: ["고집", "참을성 부족", "오만함"],
    best_jobs: ["경영자", "변호사", "사업가"],
    good_match: ["INTP", "INFP"],
    bad_match: ["ISFJ", "ESFJ"]
  },
  ENTP: {
    title: "뜨거운 논쟁을 즐기는 변론가",
    description: "지적인 도전을 두려워하지 않는 똑똑한 호기심형.",
    traits: ["창의적", "논쟁적", "에너지"],
    strengths: ["지식", "빠른 사고", "카리스마"],
    weaknesses: ["논쟁을 즐김", "무배려", "집중력 부족"],
    best_jobs: ["사업가", "주식 중개인", "컨설턴트"],
    good_match: ["INFJ", "INTJ"],
    bad_match: ["ISFJ", "ESFJ"]
  },

  // Diplomats
  INFJ: {
    title: "선의의 옹호자",
    description: "조용하고 신비로우며 샘솟는 영감으로 타인을 돕는 이상주의자.",
    traits: ["이상적", "창의적", "통찰력"],
    strengths: ["독창성", "통찰력", "신념"],
    weaknesses: ["비판에 민감", "완벽주의", "지나친 사생활 중시"],
    best_jobs: ["심리 상담가", "작가", "비영리 단체 활동가"],
    good_match: ["ENTP", "ENFP"],
    bad_match: ["ESTP", "ESTJ"]
  },
  INFP: {
    title: "열정적인 중재자",
    description: "상냥하고 이타적이며 낭만적인 성향을 가진 중재자형.",
    traits: ["공감능력", "이상주의", "적응력"],
    strengths: ["이상적", "개방적", "창의적"],
    weaknesses: ["지나친 이타주의", "비현실적", "데이터 분석 취약"],
    best_jobs: ["작가", "예술가", "상담가"],
    good_match: ["ENFJ", "ENTJ"],
    bad_match: ["ESTJ", "ESTP"]
  },
  ENFJ: {
    title: "정의로운 사회운동가",
    description: "청중을 사로잡고 의욕을 불어넣는 카리스마 넘치는 리더형.",
    traits: ["카리스마", "리더쉽", "신뢰"],
    strengths: ["신뢰성", "카리스마", "천부적 리더"],
    weaknesses: ["지나친 이상주의", "예민함", "자존감 기복"],
    best_jobs: ["교사", "인사 담당자", "정치인"],
    good_match: ["INFP", "ISFP"],
    bad_match: ["ISTP", "ISTJ"]
  },
  ENFP: {
    title: "재기발랄한 활동가",
    description: "창의적이고 활발하며 언제나 웃을 거리를 찾아내는 자유로운 영혼.",
    traits: ["열정", "창의성", "사교성"],
    strengths: ["호기심", "관찰력", "에너지"],
    weaknesses: ["실행력 부족", "과도한 생각", "감정 기복"],
    best_jobs: ["저널리스트", "배우", "컨설턴트"],
    good_match: ["INTJ", "INFJ"],
    bad_match: ["ISTJ", "ISTP"]
  },

  // Sentinels
  ISTJ: {
    title: "청렴결백한 논리주의자",
    description: "사실에 근거하여 사고하며 이성적이고 책임감이 강한 유형.",
    traits: ["책임감", "성실함", "현실적"],
    strengths: ["정직", "직설적", "의무감"],
    weaknesses: ["고집", "둔감함", "비판적"],
    best_jobs: ["회계사", "군인", "판사"],
    good_match: ["ESTP", "ESFP"],
    bad_match: ["ENFP", "INFJ"]
  },
  ISFJ: {
    title: "용감한 수호자",
    description: "소중한 이들을 수호하는 데 심혈을 기울이는 헌신적이고 성실한 방어자형.",
    traits: ["지지적", "신뢰", "인내심"],
    strengths: ["지지력", "신뢰성", "관찰력"],
    weaknesses: ["지나친 겸손", "감정을 억누름", "개인적으로 받아들임"],
    best_jobs: ["간호사", "교사", "사회복지사"],
    good_match: ["ESFP", "ESTP"],
    bad_match: ["ENTP", "ENTJ"]
  },
  ESTJ: {
    title: "엄격한 관리자",
    description: "사물이나 사람을 관리하는 데 타의 추종을 불허하는 관리자형.",
    traits: ["헌신", "강한 의지", "직설적"],
    strengths: ["헌신적", "강한 의지", "조직력"],
    weaknesses: ["융통성 부족", "변화 거부", "비판적"],
    best_jobs: ["관리자", "장교", "법조인"],
    good_match: ["ISTP", "ISFP"],
    bad_match: ["INFP", "ENFP"]
  },
  ESFJ: {
    title: "사교적인 외교관",
    description: "타인을 돕는 데 열정적이며 세심하고 사교적인 유형.",
    traits: ["배려", "사교적", "충성심"],
    strengths: ["실용적", "따뜻함", "충성심"],
    weaknesses: ["평판 집착", "융통성 부족", "비판에 취약"],
    best_jobs: ["교사", "회계", "의료 서비스"],
    good_match: ["ISFP", "ISTP"],
    bad_match: ["INTJ", "INTP"]
  },

  // Explorers
  ISTP: {
    title: "만능 재주꾼",
    description: "대담하고 현실적인 성향으로 다양한 도구 사용에 능숙한 탐험형.",
    traits: ["대담함", "현실적", "실험 정신"],
    strengths: ["낙관적", "창의적", "실용적"],
    weaknesses: ["고집", "둔감함", "비밀스러움"],
    best_jobs: ["엔지니어", "정비사", "파일럿"],
    good_match: ["ESTJ", "ENTJ"],
    bad_match: ["ENFJ", "INFJ"]
  },
  ISFP: {
    title: "호기심 많은 예술가",
    description: "항상 새로운 경험을 추구하는 유연하고 매력적인 예술가형.",
    traits: ["예술적", "매력적", "감성적"],
    strengths: ["매력적", "타인 배려", "상상력"],
    weaknesses: ["지나친 독립심", "예측 불가", "스트레스 취약"],
    best_jobs: ["예술가", "디자이너", "요리사"],
    good_match: ["ESFJ", "ESTJ"],
    bad_match: ["ENTJ", "INTJ"]
  },
  ESTP: {
    title: "모험을 즐기는 사업가",
    description: "벼랑 끝의 아슬아슬한 삶을 즐기는 명석하고 에너지 넘치는 사업가형.",
    traits: ["에너지", "통찰력", "직설적"],
    strengths: ["대담함", "이성적", "실용적"],
    weaknesses: ["둔감함", "참을성 부족", "위험 감수"],
    best_jobs: ["사업가", "영업", "응급구조사"],
    good_match: ["ISTJ", "ISFJ"],
    bad_match: ["INFJ", "INFP"]
  },
  ESFP: {
    title: "자유로운 영혼의 연예인",
    description: "즉흥적이고 넘치는 에너지로 주변을 지루할 틈 없게 만드는 연예인형.",
    traits: ["즉흥적", "에너지", "사교적"],
    strengths: ["대담함", "독창적", "쇼맨십"],
    weaknesses: ["예민함", "갈등 회피", "쉽게 지루해함"],
    best_jobs: ["배우", "가수", "이벤트 기획자"],
    good_match: ["ISTJ", "ISFJ"],
    bad_match: ["INTJ", "ENTJ"]
  },
};
