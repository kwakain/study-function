"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { PythonCodeBox } from "../PythonCodeBox";

const NAME_PRESETS = ["수달", "곽아인", "조개", "파이썬"];

export function ParamArgumentDemo() {
  const [argValue, setArgValue] = useState("수달");
  const [pulseKey, setPulseKey] = useState(0);

  const handleTrigger = (val: string) => {
    setArgValue(val);
    setPulseKey((k) => k + 1);
  };

  const safeArg = argValue.trim() || "수달";

  const code = `def say_aing(name):          # name = 매개변수(Parameter)
    print(name + " 아잉!")

say_aing("${safeArg}")       # "${safeArg}" = 인자(Argument)`;

  return (
    <div className="space-y-5">
      {/* 설명 배너 */}
      <div className="flex items-start gap-3 rounded-2xl border border-sky-200 bg-sky-50/80 p-4">
        <span className="text-2xl" aria-hidden="true">
          🦦
        </span>
        <div className="text-sm leading-relaxed text-slate-700">
          <p className="font-bold text-sky-900">
            인자(Argument)가 매개변수(Parameter) 상자로 쏙 들어가는 마법!
          </p>
          <p className="mt-0.5 text-xs sm:text-sm">
            호출할 때 건네는 실제 값이 <strong>인자</strong>, 함수 괄호 안에서 그 값을 받아주는 빈 이름표 상자가 <strong>매개변수</strong>예아잉!
          </p>
        </div>
      </div>

      {/* 값 선택/입력 컨트롤 */}
      <div className="flex flex-col gap-3 rounded-2xl border border-cyan-100 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold text-cyan-900">
            전달할 인자 선택:
          </span>
          {NAME_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handleTrigger(preset)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                safeArg === preset
                  ? "bg-sky-500 text-white shadow-sm"
                  : "bg-sky-50 text-sky-900 ring-1 ring-sky-200 hover:bg-sky-100"
              }`}
            >
              &quot;{preset}&quot;
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={argValue}
            onChange={(e) => handleTrigger(e.target.value)}
            placeholder="이름 직접 입력!"
            className="w-36 rounded-xl border border-sky-200 bg-sky-50/40 px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
          />
        </div>
      </div>

      {/* 화살표 + 말풍선("여기로 쏙 들어갔아잉!") 시각화 */}
      <div className="rounded-3xl border border-cyan-200/80 bg-gradient-to-br from-sky-50/70 via-white to-teal-50/60 p-5">
        <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[1fr_auto_1.2fr]">
          {/* 호출부: 인자(Argument) */}
          <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/70 p-4 text-center">
            <span className="inline-block rounded-full bg-amber-200/90 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900">
              호출할 때 보내는 값 · 인자 (Argument)
            </span>
            <div className="mt-3 font-mono text-sm font-bold text-slate-800 sm:text-base">
              say_aing(
              <span
                key={`arg-${pulseKey}`}
                className="animate-pop inline-block rounded-lg bg-amber-400 px-2.5 py-1 text-white shadow-sm"
              >
                &quot;{safeArg}&quot;
              </span>
              )
            </div>
            <p className="mt-2 text-xs text-amber-800">
              실제 데이터 <strong>&quot;{safeArg}&quot;</strong> 출발~!
            </p>
          </div>

          {/* 중앙 화살표 & 말풍선 */}
          <div className="flex flex-col items-center justify-center gap-1.5">
            <div
              key={`bubble-${pulseKey}`}
              className="animate-pop relative rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 px-3.5 py-1.5 text-xs font-extrabold text-white shadow-md shadow-cyan-200"
            >
              여기로 쏙 들어갔아잉! 🦦
            </div>
            <ArrowRight className="animate-flow hidden h-7 w-7 text-cyan-600 lg:block" />
            <ArrowDown className="h-6 w-6 animate-bounce text-cyan-600 lg:hidden" />
          </div>

          {/* 정의부: 매개변수(Parameter) + 실행 결과 */}
          <div className="rounded-2xl border-2 border-cyan-400 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-block rounded-full bg-cyan-100 px-2.5 py-0.5 text-[11px] font-extrabold text-cyan-800">
                함수 내부 상자 · 매개변수 (Parameter)
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-600">
                <Sparkles className="h-3.5 w-3.5" />
                자동 대입 완료!
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-xl bg-cyan-50/90 p-3 font-mono text-sm font-bold text-slate-800">
              <span>def say_aing(</span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-dashed border-cyan-500 bg-white px-2.5 py-1">
                <span className="text-cyan-700">name</span>
                <span className="text-slate-400">=</span>
                <span
                  key={`param-${pulseKey}`}
                  className="animate-pop rounded-md bg-cyan-500 px-2 py-0.5 text-xs text-white"
                >
                  &quot;{safeArg}&quot;
                </span>
              </span>
              <span>):</span>
            </div>

            <div className="mt-3 rounded-xl bg-[#0f2238] px-4 py-2.5 text-center">
              <div className="font-mono text-xs text-sky-300">
                print(<span className="text-amber-300">&quot;{safeArg}&quot;</span> + &quot; 아잉!&quot;)
              </div>
              <div
                key={`out-${pulseKey}`}
                className="animate-pop mt-1.5 text-sm font-extrabold text-emerald-300"
              >
                ▶ 출력 결과: {safeArg} 아잉!
              </div>
            </div>
          </div>
        </div>
      </div>

      <PythonCodeBox code={code} title="parameter_vs_argument.py" compact />
    </div>
  );
}
