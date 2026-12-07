"use client";

import React, { useState } from "react";
import { ArrowRight, KeyRound, Layers } from "lucide-react";

const SNACKS = [
  { index: 0, value: "조개", emoji: "🐚" },
  { index: 1, value: "성게", emoji: "🦔" },
  { index: 2, value: "새우", emoji: "🦐" },
];

const OTTER_DICT: { key: "이름" | "애교"; value: string; emoji: string }[] = [
  { key: "이름", value: "아잉수달", emoji: "🦦" },
  { key: "애교", value: "최상", emoji: "💕" },
];

export function ListDictDemo() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [selectedKey, setSelectedKey] = useState<"이름" | "애교">("애교");

  const pickedSnack = SNACKS[selectedIdx];
  const pickedDict =
    OTTER_DICT.find((item) => item.key === selectedKey) ?? OTTER_DICT[1];

  return (
    <div className="space-y-6">
      {/* 4-A. 리스트(List) 매개변수 */}
      <div className="rounded-3xl border border-cyan-200 bg-gradient-to-br from-cyan-50/70 via-white to-sky-50/60 p-5 shadow-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500 text-white shadow-xs">
              <Layers className="h-4 w-4" />
            </span>
            <div>
              <h4 className="text-sm font-extrabold text-slate-900 sm:text-base">
                ① 리스트(List)를 매개변수로 넘기기
              </h4>
              <p className="text-xs text-slate-500">
                간식 보따리(리스트)를 통째로 넘기고, 번호표(인덱스)로 쏙 꺼내아잉!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-cyan-800">인덱스 클릭:</span>
            {SNACKS.map((item) => (
              <button
                key={item.index}
                type="button"
                onClick={() => setSelectedIdx(item.index)}
                className={`rounded-lg px-2.5 py-1 font-mono text-xs font-extrabold transition ${
                  selectedIdx === item.index
                    ? "bg-cyan-500 text-white shadow-xs"
                    : "bg-white text-cyan-900 ring-1 ring-cyan-200 hover:bg-cyan-50"
                }`}
              >
                [{item.index}]
              </button>
            ))}
          </div>
        </div>

        {/* 코드 요약 */}
        <div className="mb-4 rounded-2xl bg-[#0f2238] px-4 py-3 font-mono text-xs leading-6 text-sky-100 sm:text-[13px]">
          <div>
            <span className="font-bold text-cyan-300">def</span>{" "}
            <span className="text-amber-200">first_snack</span>(snacks):
          </div>
          <div className="pl-4">
            <span className="font-bold text-emerald-300">return</span> snacks[
            <span className="rounded bg-cyan-500/30 px-1 font-bold text-amber-300">
              {selectedIdx}
            </span>
            ]
          </div>
          <div className="mt-1.5 border-t border-cyan-900/60 pt-1.5 text-cyan-200">
            first_snack([&quot;조개&quot;, &quot;성게&quot;, &quot;새우&quot;])
          </div>
        </div>

        {/* 리스트 기차 칸 -> 꺼내기 시각화 */}
        <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1.5fr_auto_1fr]">
          <div className="rounded-2xl border border-cyan-200 bg-white p-3.5">
            <div className="mb-2 text-[11px] font-bold text-cyan-700">
              매개변수 <code className="font-mono">snacks</code>에 들어온 리스트
            </div>
            <div className="grid grid-cols-3 gap-2">
              {SNACKS.map((item) => {
                const active = item.index === selectedIdx;
                return (
                  <button
                    key={item.index}
                    type="button"
                    onClick={() => setSelectedIdx(item.index)}
                    className={`flex flex-col items-center rounded-xl border-2 p-2.5 transition ${
                      active
                        ? "scale-[1.04] border-cyan-500 bg-cyan-50 shadow-sm"
                        : "border-slate-200 bg-slate-50/70 hover:border-cyan-300"
                    }`}
                  >
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                        active
                          ? "bg-cyan-500 text-white"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {item.index}번 칸
                    </span>
                    <span className="mt-1.5 text-xl">{item.emoji}</span>
                    <span className="mt-0.5 font-mono text-xs font-bold text-slate-800">
                      &quot;{item.value}&quot;
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-1">
            <span className="rounded-full bg-cyan-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-cyan-800">
              snacks[{selectedIdx}]
            </span>
            <ArrowRight className="animate-flow h-6 w-6 rotate-90 text-cyan-500 md:rotate-0" />
          </div>

          <div
            key={`snack-${selectedIdx}`}
            className="animate-pop rounded-2xl border-2 border-teal-400 bg-teal-50/80 p-4 text-center"
          >
            <div className="text-[11px] font-extrabold text-teal-800">
              꺼내진 반환값 (return)
            </div>
            <div className="mt-2 text-3xl">{pickedSnack.emoji}</div>
            <div className="mt-1 font-mono text-base font-extrabold text-teal-900">
              &quot;{pickedSnack.value}&quot;
            </div>
            <p className="mt-1 text-[11px] font-semibold text-teal-700">
              {selectedIdx}번째 간식을 쏙 꺼냈아잉!
            </p>
          </div>
        </div>
      </div>

      {/* 4-B. 딕셔너리(Dictionary) 매개변수 */}
      <div className="rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-50/70 via-white to-indigo-50/40 p-5 shadow-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500 text-white shadow-xs">
              <KeyRound className="h-4 w-4" />
            </span>
            <div>
              <h4 className="text-sm font-extrabold text-slate-900 sm:text-base">
                ② 딕셔너리(Dictionary)를 매개변수로 넘기기
              </h4>
              <p className="text-xs text-slate-500">
                이름표 열쇠(Key)로 서랍을 열어 짝꿍 값(Value)을 꺼내아잉!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-sky-800">열쇠(Key) 선택:</span>
            {OTTER_DICT.map((entry) => (
              <button
                key={entry.key}
                type="button"
                onClick={() => setSelectedKey(entry.key)}
                className={`rounded-lg px-2.5 py-1 font-mono text-xs font-extrabold transition ${
                  selectedKey === entry.key
                    ? "bg-sky-500 text-white shadow-xs"
                    : "bg-white text-sky-900 ring-1 ring-sky-200 hover:bg-sky-50"
                }`}
              >
                &quot;{entry.key}&quot;
              </button>
            ))}
          </div>
        </div>

        {/* 코드 요약 */}
        <div className="mb-4 rounded-2xl bg-[#0f2238] px-4 py-3 font-mono text-xs leading-6 text-sky-100 sm:text-[13px]">
          <div>
            <span className="font-bold text-cyan-300">def</span>{" "}
            <span className="text-amber-200">get_cuteness</span>(otter):
          </div>
          <div className="pl-4">
            <span className="font-bold text-emerald-300">return</span> otter[
            <span className="rounded bg-sky-500/30 px-1 font-bold text-amber-300">
              &quot;{selectedKey}&quot;
            </span>
            ]
          </div>
          <div className="mt-1.5 border-t border-cyan-900/60 pt-1.5 text-sky-200">
            get_cuteness(&#123;&quot;이름&quot;: &quot;아잉수달&quot;, &quot;애교&quot;: &quot;최상&quot;&#125;)
          </div>
        </div>

        {/* 딕셔너리 서랍 시각화 */}
        <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1.5fr_auto_1fr]">
          <div className="rounded-2xl border border-sky-200 bg-white p-3.5">
            <div className="mb-2 text-[11px] font-bold text-sky-700">
              매개변수 <code className="font-mono">otter</code> 딕셔너리 서랍장
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {OTTER_DICT.map((entry) => {
                const active = entry.key === selectedKey;
                return (
                  <button
                    key={entry.key}
                    type="button"
                    onClick={() => setSelectedKey(entry.key)}
                    className={`rounded-xl border-2 p-3 text-left transition ${
                      active
                        ? "scale-[1.03] border-sky-500 bg-sky-50 shadow-sm"
                        : "border-slate-200 bg-slate-50/70 hover:border-sky-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                          active
                            ? "bg-sky-500 text-white"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        🔑 Key: &quot;{entry.key}&quot;
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-1.5">
                      <span className="text-lg">{entry.emoji}</span>
                      <span className="font-mono text-xs font-extrabold text-slate-800">
                        Value: &quot;{entry.value}&quot;
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-1">
            <span className="rounded-full bg-sky-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-sky-800">
              🔑 &quot;{selectedKey}&quot;
            </span>
            <ArrowRight className="animate-flow h-6 w-6 rotate-90 text-sky-500 md:rotate-0" />
          </div>

          <div
            key={`dict-${selectedKey}`}
            className="animate-pop rounded-2xl border-2 border-pink-300 bg-gradient-to-br from-pink-50 to-sky-50 p-4 text-center"
          >
            <div className="text-[11px] font-extrabold text-sky-800">
              서랍에서 꺼낸 값 (Value)
            </div>
            <div className="mt-2 text-3xl">{pickedDict.emoji}</div>
            <div className="mt-1 font-mono text-base font-extrabold text-slate-900">
              &quot;{pickedDict.value}&quot;
            </div>
            <p className="mt-1 text-[11px] font-semibold text-pink-700">
              &quot;{selectedKey}&quot; 열쇠로 쏙 열었아잉!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
