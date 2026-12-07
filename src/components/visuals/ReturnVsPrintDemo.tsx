"use client";

import React, { useState } from "react";
import { Gift, Megaphone, Minus, Plus, Sparkles } from "lucide-react";

export function ReturnVsPrintDemo() {
  const [numA, setNumA] = useState(3);
  const [numB, setNumB] = useState(4);
  const [ranMode, setRanMode] = useState<"both" | "print" | "return">("both");

  const sum = numA + numB;

  const adjust = (setter: React.Dispatch<React.SetStateAction<number>>, delta: number) => {
    setter((prev) => Math.max(1, Math.min(20, prev + delta)));
  };

  return (
    <div className="space-y-5">
      {/* 아잉수달 설명 */}
      <div className="flex items-start gap-3 rounded-2xl border border-teal-200 bg-teal-50/80 p-4">
        <span className="text-2xl" aria-hidden="true">
          🎁
        </span>
        <div className="text-sm leading-relaxed text-slate-700">
          <p className="font-bold text-teal-900">
            print()는 허공에 말하고 끝! return은 선물을 손에 쥐여줘아잉!
          </p>
          <p className="mt-0.5 text-xs sm:text-sm">
            숫자를 바꿔보며 <code className="rounded bg-white px-1.5 py-0.5 font-mono font-bold text-rose-600 ring-1 ring-rose-200">print()</code>만 쓴 함수와{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono font-bold text-teal-700 ring-1 ring-teal-200">return</code>을 쓴 함수의 변수{" "}
            <code className="font-mono font-bold text-slate-800">clams</code>에 무엇이 담기는지 비교해 봐아잉!
          </p>
        </div>
      </div>

      {/* 숫자 a, b 조절 컨트롤 */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cyan-100 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-extrabold text-cyan-800">
              a =
            </span>
            <button
              type="button"
              onClick={() => adjust(setNumA, -1)}
              aria-label="a 감소"
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700 ring-1 ring-cyan-200 hover:bg-cyan-100"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-7 text-center font-mono text-base font-extrabold text-slate-900">
              {numA}
            </span>
            <button
              type="button"
              onClick={() => adjust(setNumA, 1)}
              aria-label="a 증가"
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700 ring-1 ring-cyan-200 hover:bg-cyan-100"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <span className="text-slate-300">|</span>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-extrabold text-cyan-800">
              b =
            </span>
            <button
              type="button"
              onClick={() => adjust(setNumB, -1)}
              aria-label="b 감소"
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700 ring-1 ring-cyan-200 hover:bg-cyan-100"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-7 text-center font-mono text-base font-extrabold text-slate-900">
              {numB}
            </span>
            <button
              type="button"
              onClick={() => adjust(setNumB, 1)}
              aria-label="b 증가"
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700 ring-1 ring-cyan-200 hover:bg-cyan-100"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-xl bg-cyan-50 p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setRanMode("both")}
            className={`rounded-lg px-2.5 py-1 transition ${
              ranMode === "both"
                ? "bg-white text-cyan-800 shadow-xs"
                : "text-slate-500 hover:text-cyan-800"
            }`}
          >
            둘 다 비교
          </button>
          <button
            type="button"
            onClick={() => setRanMode("print")}
            className={`rounded-lg px-2.5 py-1 transition ${
              ranMode === "print"
                ? "bg-rose-500 text-white shadow-xs"
                : "text-slate-500 hover:text-rose-600"
            }`}
          >
            print 집중
          </button>
          <button
            type="button"
            onClick={() => setRanMode("return")}
            className={`rounded-lg px-2.5 py-1 transition ${
              ranMode === "return"
                ? "bg-teal-500 text-white shadow-xs"
                : "text-slate-500 hover:text-teal-700"
            }`}
          >
            return 집중
          </button>
        </div>
      </div>

      {/* 좌/우 직관 비교 카드 */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* print 카드 */}
        <div
          className={`flex flex-col justify-between rounded-3xl border-2 p-5 transition ${
            ranMode === "return"
              ? "border-slate-200 bg-slate-50/70 opacity-55"
              : "border-rose-200 bg-gradient-to-b from-rose-50/70 to-white shadow-sm"
          }`}
        >
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-700">
                <Megaphone className="h-3.5 w-3.5" />
                print() — 화면에 외치고 끝!
              </span>
            </div>

            <div className="rounded-2xl bg-[#0f2238] p-3.5 font-mono text-xs leading-6 text-sky-100">
              <div>
                <span className="font-bold text-cyan-300">def</span>{" "}
                <span className="text-amber-200">shout_clam</span>(a, b):
              </div>
              <div className="pl-4">
                <span className="text-sky-300">print</span>(a + b)
              </div>
              <div className="mt-2 border-t border-cyan-900/60 pt-2">
                clams = shout_clam({numA}, {numB})
              </div>
            </div>

            {/* 시각화 영역 */}
            <div className="mt-4 space-y-2.5">
              <div className="flex items-center justify-between rounded-xl border border-rose-200/80 bg-white px-3.5 py-2.5 text-xs">
                <span className="font-bold text-slate-600">📢 화면 출력:</span>
                <span className="rounded-lg bg-rose-100 px-2.5 py-0.5 font-mono font-extrabold text-rose-700">
                  &quot;{sum}!&quot; (말하고 사라짐)
                </span>
              </div>

              <div className="rounded-2xl border-2 border-dashed border-rose-300 bg-rose-50/60 p-3.5 text-center">
                <div className="text-[11px] font-bold text-rose-700">
                  변수 상자 <code className="font-mono">clams</code> 안에는?
                </div>
                <div className="mt-1.5 font-mono text-lg font-extrabold text-rose-600">
                  None
                </div>
                <p className="mt-1 text-xs text-rose-700/80">
                  선물을 안 줘서 빈손이에아잉... 🫧 (다음 계산 불가!)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* return 카드 */}
        <div
          className={`flex flex-col justify-between rounded-3xl border-2 p-5 transition ${
            ranMode === "print"
              ? "border-slate-200 bg-slate-50/70 opacity-55"
              : "border-teal-300 bg-gradient-to-b from-teal-50/80 to-white shadow-md shadow-teal-100/70"
          }`}
        >
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500 px-3 py-1 text-xs font-extrabold text-white">
                <Gift className="h-3.5 w-3.5" />
                return — 선물을 손에 쥐여줘아잉!
              </span>
              <Sparkles className="h-4 w-4 text-teal-500" />
            </div>

            <div className="rounded-2xl bg-[#0f2238] p-3.5 font-mono text-xs leading-6 text-sky-100">
              <div>
                <span className="font-bold text-cyan-300">def</span>{" "}
                <span className="text-amber-200">add_clam</span>(a, b):
              </div>
              <div className="pl-4">
                <span className="font-bold text-emerald-300">return</span> a + b
              </div>
              <div className="mt-2 border-t border-cyan-900/60 pt-2">
                clams = add_clam({numA}, {numB})
              </div>
            </div>

            {/* 시각화 영역 */}
            <div className="mt-4 space-y-2.5">
              <div className="flex items-center justify-between rounded-xl border border-teal-200 bg-white px-3.5 py-2.5 text-xs">
                <span className="font-bold text-slate-600">🎁 반환 선물:</span>
                <span className="rounded-lg bg-teal-100 px-2.5 py-0.5 font-mono font-extrabold text-teal-800">
                  {sum} → clams 상자로 쏙!
                </span>
              </div>

              <div className="rounded-2xl border-2 border-teal-400 bg-teal-50/80 p-3.5 text-center">
                <div className="text-[11px] font-bold text-teal-800">
                  변수 상자 <code className="font-mono">clams</code> 안에는?
                </div>
                <div className="mt-1.5 font-mono text-lg font-extrabold text-teal-700">
                  🎁 {sum}
                </div>
                <p className="mt-1 text-xs font-semibold text-teal-800">
                  재사용 가능! <code className="font-mono">clams + 10</code> ={" "}
                  <strong>{sum + 10}</strong> (참 잘했아잉! 🦦)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
