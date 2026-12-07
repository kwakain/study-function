"use client";

import React, { useState } from "react";
import { Header, MainTab } from "@/components/Header";
import { VisualLearnSection } from "@/components/VisualLearnSection";
import { QuizSection, QuizSelectionMap } from "@/components/QuizSection";
import { QUIZ_QUESTIONS } from "@/data/quiz";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<MainTab>("learn");

  // 퀴즈 상태 유지 (탭 전환 시 입력값 보존)
  const [studentId, setStudentId] = useState("");
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [selections, setSelections] = useState<QuizSelectionMap>({});
  const [comment1, setComment1] = useState("");
  const [comment2, setComment2] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleTabChange = (tab: MainTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    if (isSubmitted) return;
    setSelections((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleResetQuiz = () => {
    setSelections({});
    setIsSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const answeredCount = QUIZ_QUESTIONS.filter(
    (q) => selections[q.id] !== undefined
  ).length;

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        activeTab={activeTab}
        onTabChange={handleTabChange}
        answeredCount={answeredCount}
        totalQuestions={QUIZ_QUESTIONS.length}
        isSubmitted={isSubmitted}
      />

      <main className="flex-1 pb-16">
        <div className={activeTab === "learn" ? "block" : "hidden"}>
          <VisualLearnSection onGoToQuiz={() => handleTabChange("quiz")} />
        </div>
        <div className={activeTab === "quiz" ? "block" : "hidden"}>
          <QuizSection
            studentId={studentId}
            onChangeStudentId={setStudentId}
            name={name}
            onChangeName={setName}
            department={department}
            onChangeDepartment={setDepartment}
            selections={selections}
            onSelectOption={handleSelectOption}
            comment1={comment1}
            onChangeComment1={setComment1}
            comment2={comment2}
            onChangeComment2={setComment2}
            isSubmitted={isSubmitted}
            onSubmittedChange={setIsSubmitted}
            onResetQuiz={handleResetQuiz}
            onBackToLearn={() => handleTabChange("learn")}
          />
        </div>
      </main>

      <footer className="border-t border-cyan-200/70 bg-white/80 py-6 text-center text-xs text-slate-500 backdrop-blur-xs">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="font-bold text-cyan-900">
            아잉수달의 파이썬 함수 스튜디오 · Created by 곽아인 🦦
          </p>
          <p className="mt-1 text-slate-400">
            파이썬 함수가 어렵다면 언제든 아잉수달을 찾아와아잉~ 뿌잉아잉! 🌊💙
          </p>
        </div>
      </footer>
    </div>
  );
}
