"use client";

import React from "react";
import { BookOpen, Sparkles, Trophy } from "lucide-react";
import { OtterBadge } from "./OtterBadge";

export type MainTab = "learn" | "quiz";

interface HeaderProps {
  activeTab: MainTab;
  onTabChange: (tab: MainTab) => void;
  answeredCount: number;
  totalQuestions: number;
  isSubmitted: boolean;
}

export function Header({
  activeTab,
  onTabChange,
  answeredCount,
  totalQuestions,
  isSubmitted,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-cyan-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        {/* 좌측: 아잉수달 마스코트 배지 & 타이틀 & Created by 곽아인 🦦 */}
        <div className="flex items-center gap-3">
          <OtterBadge size="md" className="animate-float" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-cyan-100 to-teal-100 px-2.5 py-0.5 text-[11px] font-extrabold text-teal-800 ring-1 ring-teal-200">
                <Sparkles className="h-3 w-3 text-cyan-600" />
                Created by 곽아인 🦦
              </span>
              <span className="hidden text-xs font-medium text-sky-600 md:inline">
                뿌잉아잉~ 파이썬 함수 놀이터
              </span>
            </div>
            <h1 className="font-display mt-0.5 truncate text-lg tracking-wide text-slate-800 sm:text-xl">
              아잉수달의 파이썬 함수 스튜디오
            </h1>
          </div>
        </div>

        {/* 우측: 학습 / 퀴즈 탭 전환 */}
        <nav
          aria-label="메인 메뉴"
          className="flex items-center gap-1.5 rounded-2xl bg-cyan-50/90 p-1.5 ring-1 ring-cyan-200/80"
        >
          <button
            type="button"
            onClick={() => onTabChange("learn")}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition sm:flex-initial sm:text-sm ${
              activeTab === "learn"
                ? "bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-sm"
                : "text-cyan-900/75 hover:bg-white/80 hover:text-cyan-900"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>시각적 함수 학습</span>
          </button>

          <button
            type="button"
            onClick={() => onTabChange("quiz")}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition sm:flex-initial sm:text-sm ${
              activeTab === "quiz"
                ? "bg-gradient-to-r from-sky-500 to-cyan-500 text-white shadow-sm"
                : "text-cyan-900/75 hover:bg-white/80 hover:text-cyan-900"
            }`}
          >
            <Trophy className="h-4 w-4" />
            <span>5문제 퀴즈</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                activeTab === "quiz"
                  ? "bg-white/25 text-white"
                  : isSubmitted
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-cyan-200/70 text-cyan-900"
              }`}
            >
              {isSubmitted ? "완료!" : `${answeredCount}/${totalQuestions}`}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
}
