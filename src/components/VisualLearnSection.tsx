"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { OtterBadge } from "./OtterBadge";
import { ClamFactoryDemo } from "./visuals/ClamFactoryDemo";
import { ParamArgumentDemo } from "./visuals/ParamArgumentDemo";
import { ReturnVsPrintDemo } from "./visuals/ReturnVsPrintDemo";
import { ListDictDemo } from "./visuals/ListDictDemo";

interface VisualLearnSectionProps {
  onGoToQuiz: () => void;
}

const LESSONS = [
  {
    id: 0,
    shortTitle: "1. def 조개 공장",
    title: "함수 정의(def)와 호출 — 아잉수달의 조개 가공 공장",
    emoji: "🐚",
  },
  {
    id: 1,
    shortTitle: "2. 매개변수 vs 인자",
    title: "매개변수(Parameter)와 인자(Argument) 쏙 넣기",
    emoji: "🫧",
  },
  {
    id: 2,
    shortTitle: "3. return vs print",
    title: "리턴(return)은 선물 🎁, print()는 말하고 끝 📢",
    emoji: "🎁",
  },
  {
    id: 3,
    shortTitle: "4. 리스트 & 딕셔너리",
    title: "리스트(List)와 딕셔너리(Dictionary)를 매개변수로!",
    emoji: "🔑",
  },
] as const;

export function VisualLearnSection({ onGoToQuiz }: VisualLearnSectionProps) {
  const [activeLesson, setActiveLesson] = useState<number>(0);
  const [visited, setVisited] = useState<number[]>([0]);

  const selectLesson = (idx: number) => {
    setActiveLesson(idx);
    setVisited((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const current = LESSONS[activeLesson];

  return (
    <section className="mx-auto max-w-5xl px-4 py-7 sm:px-6">
      {/* 아잉수달 히어로 인사 카드 */}
      <div className="mb-7 overflow-hidden rounded-3xl border border-cyan-200/80 bg-gradient-to-r from-cyan-500 via-teal-400 to-sky-400 p-6 text-white shadow-lg shadow-cyan-100 sm:p-7">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <OtterBadge size="lg" className="animate-float shadow-md" />
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-0.5 text-xs font-extrabold backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5" />
                안녕하세아잉! 튜터 아잉수달이에아잉 🦦
              </span>
              <h2 className="font-display mt-1.5 text-2xl tracking-wide sm:text-3xl">
                눈으로 보고 직접 눌러보는 파이썬 함수!
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-cyan-50 sm:text-sm">
                어려운 코드도 아잉수달이랑 같이 조개 까듯 톡톡 눌러보면 한눈에 쏙 들어와아잉~ 뿌잉아잉!
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 rounded-2xl bg-white/20 px-4 py-2.5 text-xs font-extrabold backdrop-blur-xs ring-1 ring-white/30">
            <span>학습 스텝</span>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-sm text-teal-700">
              {visited.length} / {LESSONS.length}
            </span>
          </div>
        </div>
      </div>

      {/* 4개 학습 모듈 선택 탭 */}
      <div className="mb-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {LESSONS.map((lesson) => {
          const isActive = activeLesson === lesson.id;
          const isVisited = visited.includes(lesson.id);
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => selectLesson(lesson.id)}
              className={`group flex items-center justify-between gap-2 rounded-2xl border-2 px-3.5 py-3 text-left transition ${
                isActive
                  ? "border-cyan-500 bg-white text-cyan-950 shadow-md shadow-cyan-100"
                  : "border-cyan-100 bg-white/75 text-slate-600 hover:border-cyan-300 hover:bg-white"
              }`}
            >
              <div className="min-w-0">
                <div className="text-lg">{lesson.emoji}</div>
                <div className="mt-1 truncate text-xs font-extrabold sm:text-[13px]">
                  {lesson.shortTitle}
                </div>
              </div>
              {isVisited && (
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? "text-teal-500" : "text-teal-400/80"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* 현재 선택된 인터랙티브 학습 카드 */}
      <div className="overflow-hidden rounded-3xl border border-cyan-200/80 bg-white shadow-md shadow-cyan-100/60">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-100 bg-gradient-to-r from-cyan-50/90 via-white to-sky-50/90 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">{current.emoji}</span>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-600">
                Visual Lab 0{activeLesson + 1} / 04
              </span>
              <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">
                {current.title}
              </h3>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          {activeLesson === 0 && <ClamFactoryDemo />}
          {activeLesson === 1 && <ParamArgumentDemo />}
          {activeLesson === 2 && <ReturnVsPrintDemo />}
          {activeLesson === 3 && <ListDictDemo />}
        </div>

        {/* 이전 / 다음 / 퀴즈 이동 푸터 */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-cyan-100 bg-cyan-50/40 px-6 py-4">
          <button
            type="button"
            disabled={activeLesson === 0}
            onClick={() => selectLesson(Math.max(0, activeLesson - 1))}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-200 bg-white px-4 py-2 text-xs font-bold text-cyan-900 transition hover:bg-cyan-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>이전 개념</span>
          </button>

          {activeLesson < LESSONS.length - 1 ? (
            <button
              type="button"
              onClick={() => selectLesson(activeLesson + 1)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:brightness-105"
            >
              <span>다음 시각화 보러 가기아잉! 🦦</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onGoToQuiz}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-500 px-5 py-2.5 text-xs font-extrabold text-white shadow-md shadow-cyan-200 transition hover:brightness-105"
            >
              <span>다 배웠어아잉! 5문제 퀴즈 풀러 가기 🦦✨</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
