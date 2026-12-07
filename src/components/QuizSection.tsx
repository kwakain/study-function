"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  BookOpen,
  Building2,
  CheckCircle2,
  Heart,
  IdCard,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  Trophy,
  User,
  XCircle,
} from "lucide-react";
import { APPS_SCRIPT_URL, QuizSubmissionPayload } from "@/config/appsScript";
import { QUIZ_QUESTIONS, getOtterReaction } from "@/data/quiz";
import { OtterBadge } from "./OtterBadge";
import { PythonCodeBox } from "./PythonCodeBox";

export type QuizSelectionMap = Partial<Record<number, number>>;
type SendStatus = "idle" | "sending" | "success" | "error";

interface QuizSectionProps {
  studentId: string;
  onChangeStudentId: (v: string) => void;
  name: string;
  onChangeName: (v: string) => void;
  department: string;
  onChangeDepartment: (v: string) => void;
  selections: QuizSelectionMap;
  onSelectOption: (questionId: number, optionIndex: number) => void;
  comment1: string;
  onChangeComment1: (v: string) => void;
  comment2: string;
  onChangeComment2: (v: string) => void;
  isSubmitted: boolean;
  onSubmittedChange: (submitted: boolean) => void;
  onResetQuiz: () => void;
  onBackToLearn: () => void;
}

export function QuizSection({
  studentId,
  onChangeStudentId,
  name,
  onChangeName,
  department,
  onChangeDepartment,
  selections,
  onSelectOption,
  comment1,
  onChangeComment1,
  comment2,
  onChangeComment2,
  isSubmitted,
  onSubmittedChange,
  onResetQuiz,
  onBackToLearn,
}: QuizSectionProps) {
  const [validationError, setValidationError] = useState<string | null>(null);
  const [missingList, setMissingList] = useState<string[]>([]);
  const [sendStatus, setSendStatus] = useState<SendStatus>("idle");
  const [lastPayload, setLastPayload] = useState<QuizSubmissionPayload | null>(
    null
  );
  const resultRef = useRef<HTMLDivElement | null>(null);

  const grading = useMemo(() => {
    const scores: number[] = QUIZ_QUESTIONS.map((q) => {
      const chosen = selections[q.id];
      return chosen === q.correctIndex ? 20 : 0;
    });
    const answers = QUIZ_QUESTIONS.map((q) => {
      const chosen = selections[q.id];
      return chosen !== undefined ? q.options[chosen] : "";
    });
    const totalScore = scores.reduce((acc, s) => acc + s, 0);
    return { scores, answers, totalScore };
  }, [selections]);

  const postToGoogleSheets = async (payload: QuizSubmissionPayload) => {
    setSendStatus("sending");
    try {
      await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });
      setSendStatus("success");
    } catch {
      setSendStatus("error");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitted) return;

    const missing: string[] = [];
    if (!studentId.trim()) missing.push("학번");
    if (!name.trim()) missing.push("이름");
    if (!department.trim()) missing.push("학과");

    const unansweredNumbers = QUIZ_QUESTIONS.filter(
      (q) => selections[q.id] === undefined
    ).map((q) => `${q.id}번`);
    if (unansweredNumbers.length > 0) {
      missing.push(`퀴즈 미선택 (${unansweredNumbers.join(", ")})`);
    }

    if (!comment1.trim()) missing.push("칭찬 코멘트 1");
    if (!comment2.trim()) missing.push("칭찬 코멘트 2");

    if (missing.length > 0) {
      setMissingList(missing);
      setValidationError("빈칸을 다 채워주세아잉! 🦦");
      return;
    }

    setValidationError(null);
    setMissingList([]);

    const payload: QuizSubmissionPayload = {
      studentId: studentId.trim(),
      name: name.trim(),
      department: department.trim(),
      totalScore: grading.totalScore,
      scores: grading.scores,
      answers: grading.answers,
      comment1: comment1.trim(),
      comment2: comment2.trim(),
    };

    setLastPayload(payload);
    onSubmittedChange(true);

    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);

    await postToGoogleSheets(payload);
  };

  const handleReset = () => {
    setValidationError(null);
    setMissingList([]);
    setSendStatus("idle");
    setLastPayload(null);
    onResetQuiz();
  };

  const reaction = getOtterReaction(grading.totalScore);

  return (
    <section className="mx-auto max-w-4xl px-4 py-7 sm:px-6">
      {/* 퀴즈 배너 */}
      <div className="mb-6 overflow-hidden rounded-3xl border border-sky-200 bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-400 p-6 text-white shadow-lg shadow-cyan-100 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <OtterBadge size="md" className="shadow-sm" />
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-0.5 text-xs font-extrabold">
                <Trophy className="h-3.5 w-3.5" />
                초간단 기초 5문제 · 각 20점 (100점 만점)
              </span>
              <h2 className="font-display mt-1 text-2xl tracking-wide sm:text-3xl">
                아잉수달 파이썬 함수 퀴즈 도전! 🦦
              </h2>
              <p className="mt-0.5 text-xs text-cyan-50 sm:text-sm">
                코드만 눈으로 쓱 봐도 바로 풀 수 있어아잉! 다 풀고 따뜻한 칭찬도 남겨주세아잉~
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 제출 후 즉시 채점 결과 대시보드 */}
      {isSubmitted && (
        <div
          ref={resultRef}
          className="animate-pop mb-7 scroll-mt-24 overflow-hidden rounded-3xl border-2 border-cyan-300 bg-white shadow-lg shadow-cyan-100"
        >
          <div className="bg-gradient-to-r from-cyan-500 via-teal-500 to-sky-500 px-6 py-6 text-white sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <OtterBadge size="lg" className="animate-float" />
                <div>
                  <span className="inline-block rounded-full bg-white/20 px-3 py-0.5 text-xs font-extrabold">
                    {department.trim()} · {name.trim()} ({studentId.trim()})
                  </span>
                  <div className="mt-1 flex items-baseline gap-2.5">
                    <span className="font-display text-4xl sm:text-5xl">
                      {grading.totalScore}점
                    </span>
                    <span className="text-sm font-bold text-cyan-100">
                      / 100점 만점
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-extrabold text-amber-200">
                    {reaction.message}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={onBackToLearn}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/20 px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-white/30"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>학습 복습하기</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-cyan-800 shadow-xs transition hover:bg-cyan-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>다시 풀어보기아잉</span>
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4 p-6 sm:px-8">
            {/* 구글 시트 전송 상태 안내 */}
            {sendStatus === "sending" && (
              <div className="flex items-center gap-3 rounded-2xl border border-cyan-200 bg-cyan-50 px-4 py-3.5 text-sm font-bold text-cyan-900">
                <Loader2 className="h-5 w-5 shrink-0 animate-spin text-cyan-600" />
                <span>
                  아잉수달이 답안과 칭찬을 조개 바구니에 담아 구글 시트로 헤엄쳐 배달 중이에아잉~ 🦦🌊
                </span>
              </div>
            )}

            {sendStatus === "success" && (
              <div
                role="status"
                className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm font-extrabold text-emerald-800"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                <span>
                  답안과 칭찬 코멘트가 구글 시트에 무사히 도착했아잉! 고마워아잉 🦦🎉
                </span>
              </div>
            )}

            {sendStatus === "error" && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-sm font-bold text-rose-800">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 shrink-0 text-rose-600" />
                  <span>
                    앗, 파도가 세서 전송이 잠시 멈췄아잉! 다시 보내볼까아잉? 🦦
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => lastPayload && postToGoogleSheets(lastPayload)}
                  className="rounded-xl bg-rose-500 px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-rose-600"
                >
                  다시 보내기아잉
                </button>
              </div>
            )}

            {/* 문항별 획득 점수 요약 (20점 또는 0점) */}
            <div>
              <div className="mb-2 text-xs font-extrabold text-slate-500">
                문항별 획득 점수 (각 20점)
              </div>
              <div className="grid grid-cols-5 gap-2">
                {QUIZ_QUESTIONS.map((q, idx) => {
                  const pts = grading.scores[idx];
                  const ok = pts === 20;
                  return (
                    <div
                      key={q.id}
                      className={`flex flex-col items-center rounded-2xl border py-2.5 text-center ${
                        ok
                          ? "border-teal-200 bg-teal-50/80 text-teal-800"
                          : "border-rose-200 bg-rose-50/80 text-rose-700"
                      }`}
                    >
                      <span className="text-[11px] font-bold">Q{q.id}</span>
                      <span className="mt-0.5 text-sm font-extrabold">
                        {pts}점
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {/* 1) 응시자 정보 입력란 (학번, 이름, 학과) */}
        <div className="rounded-3xl border border-cyan-200/80 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                1. 응시자 정보를 입력해 주세아잉!{" "}
                <span className="text-rose-500">*</span>
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                학번, 이름, 학과를 모두 적어주시면 구글 시트에 예쁘게 기록돼아잉 🦦
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="input-student-id"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-cyan-900"
              >
                <IdCard className="h-3.5 w-3.5 text-cyan-600" />
                학번 <span className="text-rose-500">*</span>
              </label>
              <input
                id="input-student-id"
                type="text"
                disabled={isSubmitted}
                value={studentId}
                onChange={(e) => {
                  onChangeStudentId(e.target.value);
                  setValidationError(null);
                }}
                placeholder="예: 2026123456"
                className="w-full rounded-xl border border-cyan-200 bg-cyan-50/30 px-3.5 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 transition focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-cyan-100 disabled:bg-slate-100 disabled:text-slate-500"
              />
            </div>

            <div>
              <label
                htmlFor="input-name"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-cyan-900"
              >
                <User className="h-3.5 w-3.5 text-cyan-600" />
                이름 <span className="text-rose-500">*</span>
              </label>
              <input
                id="input-name"
                type="text"
                disabled={isSubmitted}
                value={name}
                onChange={(e) => {
                  onChangeName(e.target.value);
                  setValidationError(null);
                }}
                placeholder="예: 홍길동"
                className="w-full rounded-xl border border-cyan-200 bg-cyan-50/30 px-3.5 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 transition focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-cyan-100 disabled:bg-slate-100 disabled:text-slate-500"
              />
            </div>

            <div>
              <label
                htmlFor="input-department"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-cyan-900"
              >
                <Building2 className="h-3.5 w-3.5 text-cyan-600" />
                학과 <span className="text-rose-500">*</span>
              </label>
              <input
                id="input-department"
                type="text"
                disabled={isSubmitted}
                value={department}
                onChange={(e) => {
                  onChangeDepartment(e.target.value);
                  setValidationError(null);
                }}
                placeholder="예: 수학과"
                className="w-full rounded-xl border border-cyan-200 bg-cyan-50/30 px-3.5 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 transition focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-cyan-100 disabled:bg-slate-100 disabled:text-slate-500"
              />
            </div>
          </div>
        </div>

        {/* 2) 5문항 객관식 퀴즈 */}
        <div className="space-y-5">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const chosen = selections[q.id];
            const isCorrect = chosen === q.correctIndex;
            const earned = grading.scores[idx];

            return (
              <div
                key={q.id}
                className={`rounded-3xl border bg-white p-6 shadow-sm transition ${
                  isSubmitted
                    ? isCorrect
                      ? "border-teal-300 ring-2 ring-teal-100"
                      : "border-rose-300 ring-2 ring-rose-100"
                    : chosen !== undefined
                    ? "border-cyan-300"
                    : "border-cyan-200/80"
                }`}
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 items-center rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 px-3 font-mono text-xs font-extrabold text-white">
                      문제 {q.id}
                    </span>
                    <span className="rounded-full bg-sky-50 px-3 py-0.5 text-xs font-bold text-sky-700 ring-1 ring-sky-200">
                      {q.badge} · 20점
                    </span>
                  </div>

                  {isSubmitted && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold ${
                        isCorrect
                          ? "bg-teal-100 text-teal-800"
                          : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          정답! (+{earned}점 · 참 잘했아잉! 🦦)
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" />
                          아쉬워아잉! ({earned}점 · 정답: {q.options[q.correctIndex]})
                        </>
                      )}
                    </span>
                  )}
                </div>

                <h4 className="text-base font-extrabold leading-relaxed text-slate-900">
                  {q.question}
                </h4>

                {q.codeSnippet && (
                  <div className="mt-3.5">
                    <PythonCodeBox
                      code={q.codeSnippet}
                      title={`quiz_${q.id}.py`}
                      compact
                    />
                  </div>
                )}

                {/* 보기 4개 */}
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = chosen === optIdx;
                    const isAnswer = optIdx === q.correctIndex;

                    let cardCls =
                      "border-cyan-100 bg-cyan-50/25 text-slate-700 hover:border-cyan-400 hover:bg-cyan-50/80";

                    if (!isSubmitted && isSelected) {
                      cardCls =
                        "border-cyan-500 bg-cyan-50 text-cyan-950 ring-2 ring-cyan-300/60";
                    } else if (isSubmitted) {
                      if (isAnswer) {
                        cardCls =
                          "border-teal-500 bg-teal-50 text-teal-950 ring-2 ring-teal-300/60";
                      } else if (isSelected && !isAnswer) {
                        cardCls =
                          "border-rose-400 bg-rose-50 text-rose-900 ring-2 ring-rose-200";
                      } else {
                        cardCls =
                          "border-slate-200 bg-slate-50/60 text-slate-400";
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isSubmitted}
                        onClick={() => {
                          onSelectOption(q.id, optIdx);
                          setValidationError(null);
                        }}
                        className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition ${cardCls} ${
                          isSubmitted ? "cursor-default" : "cursor-pointer"
                        }`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                            isSubmitted
                              ? isAnswer
                                ? "bg-teal-500 text-white"
                                : isSelected
                                ? "bg-rose-500 text-white"
                                : "bg-slate-200 text-slate-500"
                              : isSelected
                              ? "bg-cyan-500 text-white"
                              : "bg-white text-cyan-800 ring-1 ring-cyan-200"
                          }`}
                        >
                          {optIdx + 1}
                        </span>
                        <span className="font-mono text-sm font-bold">
                          {opt}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* 제출 후 간단한 해설 */}
                {isSubmitted && (
                  <div className="mt-4 rounded-2xl border border-cyan-100 bg-cyan-50/70 px-4 py-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    <span className="mr-1.5 font-extrabold text-cyan-800">
                      🦦 아잉수달 해설:
                    </span>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 3) 웹앱에 대한 칭찬 코멘트 작성란 (2개 모두 필수) */}
        <div className="rounded-3xl border-2 border-pink-200/80 bg-gradient-to-br from-pink-50/60 via-white to-cyan-50/60 p-6 shadow-sm">
          <div className="mb-4 flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-pink-100 text-pink-500">
              <Heart className="h-5 w-5 fill-pink-400 text-pink-500" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                아잉수달과 제작자 곽아인을 위해 따뜻한 칭찬 2가지를 남겨주세아잉! 🦦💕
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                두 칸 모두 꼭 채워주셔야 제출할 수 있어아잉~ 따뜻한 한마디가 큰 힘이 돼아잉!
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="comment-1"
                className="mb-1.5 block text-xs font-extrabold text-pink-800"
              >
                칭찬 코멘트 1 <span className="text-rose-500">*</span>
              </label>
              <input
                id="comment-1"
                type="text"
                disabled={isSubmitted}
                value={comment1}
                onChange={(e) => {
                  onChangeComment1(e.target.value);
                  setValidationError(null);
                }}
                placeholder="예: 수달 캐릭터 덕분에 함수가 한눈에 쏙 들어왔아잉!"
                className="w-full rounded-xl border border-pink-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-100 disabled:bg-slate-100 disabled:text-slate-500"
              />
            </div>

            <div>
              <label
                htmlFor="comment-2"
                className="mb-1.5 block text-xs font-extrabold text-pink-800"
              >
                칭찬 코멘트 2 <span className="text-rose-500">*</span>
              </label>
              <input
                id="comment-2"
                type="text"
                disabled={isSubmitted}
                value={comment2}
                onChange={(e) => {
                  onChangeComment2(e.target.value);
                  setValidationError(null);
                }}
                placeholder="예: 리스트랑 딕셔너리 시각화가 너무 귀엽고 이해하기 쉬워요!"
                className="w-full rounded-xl border border-pink-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-100 disabled:bg-slate-100 disabled:text-slate-500"
              />
            </div>
          </div>
        </div>

        {/* 누락 검증 경고 알림 */}
        {validationError && (
          <div
            role="alert"
            className="animate-pop flex items-start gap-3 rounded-2xl border-2 border-amber-300 bg-amber-50 px-5 py-4 text-amber-950 shadow-sm"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <p className="text-sm font-extrabold">{validationError}</p>
              {missingList.length > 0 && (
                <p className="mt-1 text-xs font-semibold text-amber-800">
                  아직 비어 있는 항목: {missingList.join(" · ")}
                </p>
              )}
            </div>
          </div>
        )}

        {/* 제출 버튼 */}
        {!isSubmitted && (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-cyan-200 bg-white p-6 text-center shadow-sm">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 via-teal-500 to-sky-500 px-8 py-4 text-base font-extrabold text-white shadow-lg shadow-cyan-200/80 transition hover:brightness-105 active:scale-[0.98] sm:w-auto"
            >
              <Send className="h-5 w-5" />
              <span>제출하고 점수 확인하기아잉! 🦦</span>
              <Sparkles className="h-4 w-4" />
            </button>
            <p className="mt-2.5 text-xs text-slate-500">
              제출과 동시에 채점 결과를 확인하고 구글 시트에 안전하게 저장돼아잉!
            </p>
          </div>
        )}
      </form>
    </section>
  );
}
