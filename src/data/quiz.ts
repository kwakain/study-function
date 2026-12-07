export interface QuizQuestion {
  id: number;
  badge: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    badge: "함수 정의",
    question: "파이썬에서 함수를 정의할 때 사용하는 키워드는 무엇인가요?",
    options: ["function", "def", "define", "func"],
    correctIndex: 1,
    explanation:
      "파이썬에서는 define의 줄임말인 def 키워드로 함수를 만들어요! def 함수이름(): 형태를 꼭 기억해아잉! 🦦",
  },
  {
    id: 2,
    badge: "매개변수",
    question:
      '다음 코드에서 say_aing("수달")을 호출했을 때 출력 결과는 무엇인가요?',
    codeSnippet: `def say_aing(name):
    print(name + " 아잉!")

say_aing("수달")`,
    options: ["name 아잉!", "수달 아잉!", "수달", "아잉! 수달"],
    correctIndex: 1,
    explanation:
      '인자 "수달"이 매개변수 name에 쏙 들어가서 "수달" + " 아잉!"이 실행되니 "수달 아잉!"이 출력돼아잉!',
  },
  {
    id: 3,
    badge: "리턴 (return)",
    question: "다음 코드 실행 후 변수 clams에 저장되는 값은 무엇인가요?",
    codeSnippet: `def add_clam(a, b):
    return a + b

clams = add_clam(3, 4)`,
    options: ["3", "4", "7", "None"],
    correctIndex: 2,
    explanation:
      "3과 4가 각각 a, b로 들어가 더해지고, return이 결과값 7을 선물처럼 돌려주니까 clams에는 7이 저장돼아잉! 🎁",
  },
  {
    id: 4,
    badge: "리스트 매개변수",
    question: "다음 코드의 실행 결과는 무엇인가요?",
    codeSnippet: `def pick_first(items):
    return items[0]

print(pick_first(["조개", "미역", "돌멩이"]))`,
    options: ["조개", "미역", "돌멩이", "0"],
    correctIndex: 0,
    explanation:
      '파이썬 리스트의 인덱스는 0부터 시작해아잉! items[0]은 맨 첫 번째 요소인 "조개"를 꺼내서 반환해줘아잉! 🐚',
  },
  {
    id: 5,
    badge: "딕셔너리 매개변수",
    question: "다음 코드의 실행 결과는 무엇인가요?",
    codeSnippet: `def check_maker(info):
    return info["제작자"]

print(check_maker({"캐릭터": "수달", "제작자": "곽아인"}))`,
    options: ["캐릭터", "수달", "제작자", "곽아인"],
    correctIndex: 3,
    explanation:
      '딕셔너리에서 키(Key) "제작자"로 서랍을 열면 짝꿍 값(Value)인 "곽아인"이 쏙 나와아잉! 뿌잉아잉~ 🦦💕',
  },
];

export function getOtterReaction(totalScore: number): {
  title: string;
  message: string;
  mood: "perfect" | "great" | "good" | "cheer";
} {
  if (totalScore === 100) {
    return {
      title: "100점 만점! 황금 조개 획득!",
      message: "완벽해아잉! 천재 수달 인정! 🦦✨",
      mood: "perfect",
    };
  }
  if (totalScore >= 80) {
    return {
      title: "와아~ 엄청 잘했아잉!",
      message: "참 잘했아잉! 🦦 한 문제만 더 챙기면 완벽한 만점 수달이에아잉! 💙",
      mood: "great",
    };
  }
  if (totalScore >= 60) {
    return {
      title: "기초 탄탄 아기 수달!",
      message: "잘 따라오고 있어아잉! 틀린 문제 해설만 살짝 보면 바로 마스터할 거예아잉~ 🦦🐚",
      mood: "good",
    };
  }
  return {
    title: "아잉수달이 응원해아잉!",
    message: "괜찮아아잉~ 뿌잉아잉~ 🦦🌊 위쪽 시각화 놀이터에서 한 번만 더 눌러보면 금방 이해될 거예아잉!",
    mood: "cheer",
  };
}
