"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Cog, Play, RotateCcw, Sparkles } from "lucide-react";
import { PythonCodeBox } from "../PythonCodeBox";

const CLAM_PRESETS = [
  { label: "조개", emoji: "🐚" },
  { label: "가리비", emoji: "🦪" },
  { label: "진주조개", emoji: "💎" },
  { label: "바지락", emoji: "🌊" },
];

export function ClamFactoryDemo() {
  const [clamInput, setClamInput] = useState("조개");
  const [step, setStep] = useState<0 | 1 | 2 | 3>(3); // 0:대기, 1:입력투입, 2:공장가공, 3:완성출력
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const runFactory = (targetInput?: string) => {
    clearTimers();
    const val = (targetInput ?? clamInput).trim() || "조개";
    if (targetInput !== undefined) {
      setClamInput(targetInput);
    }

    setStep(1);
    const t1 = window.setTimeout(() => setStep(2), 650);
    const t2 = window.setTimeout(() => setStep(3), 1350);
    timersRef.current = [t1, t2];
  };

  const displayClam = clamInput.trim() || "조개";
  const activeCodeLine = step === 1 ? 5 : step === 2 ? 2 : step === 3 ? 3 : undefined;

  const code = `def clam_factory(clam):
    cooked = f"맛있는 {clam} 구이 완성아잉! 🐚✨"
    return cooked

result = clam_factory("${displayClam}")`;

  return (
    <div className="space-y-5">
      {/* 아잉수달 한마디 */}
      <div className="flex items-start gap-3 rounded-2xl border border-cyan-200 bg-cyan-50/80 p-4">
        <span className="text-2xl" aria-hidden="true">
          🦦
        </span>
        <div className="text-sm leading-relaxed text-slate-700">
          <p className="font-bold text-cyan-900">
            아잉수달의 조개 가공 공장(Function Machine)에 어서 와아잉!
          </p>
          <p className="mt-0.5 text-xs sm:text-sm">
            <code className="rounded bg-white px-1.5 py-0.5 font-mono font-bold text-cyan-700 ring-1 ring-cyan-200">
              def
            </code>
            로 공장을 한 번 만들어 두면, 조개를 넣을(호출할) 때마다 알아서 척척 가공해서 돌려줘아잉!
          </p>
        </div>
      </div>

      {/* 입력 컨트롤 바 */}
      <div className="flex flex-col gap-3 rounded-2xl border border-sky-100 bg-sky-50/60 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold text-sky-900">
            넣을 재료 고르기:
          </span>
          {CLAM_PRESETS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => runFactory(item.label)}
              className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                displayClam === item.label
                  ? "bg-cyan-500 text-white shadow-sm"
                  : "bg-white text-slate-700 ring-1 ring-cyan-200 hover:bg-cyan-50"
              }`}
            >
              <span>{item.emoji}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={clamInput}
            onChange={(e) => setClamInput(e.target.value)}
            placeholder="직접 입력 (예: 꼬막)"
            className="w-36 rounded-xl border border-cyan-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-200"
          />
          <button
            type="button"
            onClick={() => runFactory()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 px-3.5 py-1.5 text-xs font-extrabold text-white shadow-sm transition hover:brightness-105 active:scale-95"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>공장 가동아잉!</span>
          </button>
        </div>
      </div>

      {/* 3단계 공장 머신 시각화 */}
      <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-[1fr_auto_1.35fr_auto_1fr]">
        {/* 1. 입력 */}
        <div
          className={`flex flex-col justify-between rounded-2xl border-2 p-4 transition-all duration-300 ${
            step === 1
              ? "scale-[1.03] border-amber-400 bg-amber-50 shadow-md shadow-amber-100"
              : "border-cyan-100 bg-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-800">
              STEP 1 · 입력(호출)
            </span>
            <span className="text-lg">🐚</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            함수를 부르며 재료 투입!
          </p>
          <div className="mt-3 rounded-xl bg-amber-100/70 px-3 py-2 text-center font-mono text-xs font-bold text-amber-900">
            &quot;{displayClam}&quot;
          </div>
        </div>

        <div className="hidden items-center justify-center md:flex">
          <ArrowRight
            className={`h-6 w-6 transition-colors ${
              step >= 1 ? "animate-flow text-cyan-500" : "text-slate-300"
            }`}
          />
        </div>

        {/* 2. 함수 상자 (def) */}
        <div
          className={`relative flex flex-col justify-between rounded-2xl border-2 p-4 transition-all duration-300 ${
            step === 2
              ? "scale-[1.03] border-cyan-500 bg-gradient-to-br from-cyan-50 to-teal-50 shadow-md shadow-cyan-100"
              : "border-cyan-200 bg-gradient-to-br from-cyan-50/50 to-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
              <Cog
                className={`h-3.5 w-3.5 ${step === 2 ? "animate-spin" : ""}`}
              />
              STEP 2 · def 공장 상자
            </span>
            <span className="text-xs font-bold text-teal-700">
              {step === 2 ? "지글지글 가공 중아잉!" : "대기 완료"}
            </span>
          </div>
          <div className="mt-3 rounded-xl bg-[#0f2238] px-3 py-2.5 font-mono text-xs text-cyan-100">
            <div className="text-cyan-300">def clam_factory(clam):</div>
            <div
              className={`mt-1 rounded px-1.5 py-0.5 transition ${
                step === 2 ? "bg-cyan-400/25 text-amber-200" : "text-sky-100"
              }`}
            >
              &nbsp;&nbsp;cooked = f&quot;맛있는 &#123;clam&#125; 구이...&quot;
            </div>
            <div
              className={`rounded px-1.5 py-0.5 transition ${
                step === 3 ? "bg-teal-400/25 text-emerald-300" : "text-sky-100"
              }`}
            >
              &nbsp;&nbsp;return cooked
            </div>
          </div>
        </div>

        <div className="hidden items-center justify-center md:flex">
          <ArrowRight
            className={`h-6 w-6 transition-colors ${
              step === 3 ? "animate-flow text-teal-500" : "text-slate-300"
            }`}
          />
        </div>

        {/* 3. 출력 */}
        <div
          className={`flex flex-col justify-between rounded-2xl border-2 p-4 transition-all duration-300 ${
            step === 3
              ? "scale-[1.03] border-teal-400 bg-teal-50 shadow-md shadow-teal-100"
              : "border-cyan-100 bg-white opacity-70"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-teal-100 px-2.5 py-0.5 text-[11px] font-extrabold text-teal-800">
              <Sparkles className="h-3 w-3" />
              STEP 3 · 출력(반환)
            </span>
            <span className="text-lg">🍽️</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            가공 완료! 밖으로 짠~
          </p>
          <div className="mt-3 rounded-xl bg-white px-3 py-2 text-center text-xs font-extrabold text-teal-800 ring-1 ring-teal-200">
            {step === 3
              ? `"맛있는 ${displayClam} 구이 완성아잉! 🐚✨"`
              : "가공을 기다리는 중..."}
          </div>
        </div>
      </div>

      {/* 하이라이트 연동 코드 박스 */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-bold text-slate-600">
            실행 중인 코드 줄이 실시간으로 반짝여아잉!
          </span>
          <button
            type="button"
            onClick={() => runFactory()}
            className="inline-flex items-center gap-1 text-xs font-bold text-cyan-700 hover:text-cyan-900"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>애니메이션 다시 보기</span>
          </button>
        </div>
        <PythonCodeBox
          code={code}
          title="clam_factory.py"
          activeLine={activeCodeLine}
        />
      </div>
    </div>
  );
}
