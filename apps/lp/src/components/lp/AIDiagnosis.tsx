"use client";

import { useMemo, useRef, useState } from "react";
import { Brain, Check, ChevronRight } from "lucide-react";
import { CAMPAIGN_STORES } from "@/lib/campaign";
import { LINE_URL_BY_STORE } from "@/lib/constants";
import { navigateToStoreLine } from "@/lib/googleAdsTracking";
import {
  QUESTIONS,
  buildDiagnosis,
  diagnosisText,
  formatWeightChangeLabel,
  type Answers,
} from "@/lib/aiDiagnosis";

function newSessionId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `d-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

async function saveDiagnosisLog(payload: {
  event: "completed" | "line";
  sessionId: string;
  storeId?: string;
  answers: Answers;
}) {
  try {
    await fetch("/api/ai-diagnosis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    });
  } catch {
    // 診断表示は止めない
  }
}

export function LPAIDiagnosis() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const [pickingStore, setPickingStore] = useState(false);
  const [bodyError, setBodyError] = useState("");
  const sessionIdRef = useRef(newSessionId());
  const savedRef = useRef(false);

  const current = QUESTIONS[step];
  const diagnosis = useMemo(() => (done ? buildDiagnosis(answers) : null), [done, answers]);

  const finish = (nextAnswers: Answers) => {
    setAnswers(nextAnswers);
    setDone(true);
    if (savedRef.current) return;
    savedRef.current = true;
    void saveDiagnosisLog({
      event: "completed",
      sessionId: sessionIdRef.current,
      answers: nextAnswers,
    });
  };

  const goNext = (nextAnswers: Answers) => {
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
      setAnswers(nextAnswers);
      return;
    }
    finish(nextAnswers);
  };

  const selectOption = (id: string) => {
    if (!current || current.type !== "choice") return;
    goNext({ ...answers, [current.key]: id });
  };

  const submitBody = () => {
    const h = Number(answers.height);
    const w = Number(answers.weight);
    if (!h || h < 120 || h > 220) {
      setBodyError("身長は120〜220cmで入力してください");
      return;
    }
    if (!w || w < 30 || w > 200) {
      setBodyError("体重は30〜200kgで入力してください");
      return;
    }
    setBodyError("");
    goNext({ ...answers });
  };

  const reset = () => {
    setStarted(false);
    setStep(0);
    setAnswers({});
    setDone(false);
    setCopied(false);
    setPickingStore(false);
    setBodyError("");
    sessionIdRef.current = newSessionId();
    savedRef.current = false;
  };

  const consult = async (storeId: string) => {
    if (!diagnosis) return;
    const text = diagnosisText(diagnosis, answers);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
    void saveDiagnosisLog({
      event: "line",
      sessionId: sessionIdRef.current,
      storeId,
      answers,
    });
    const url = LINE_URL_BY_STORE[storeId] ?? LINE_URL_BY_STORE.ebisu;
    navigateToStoreLine(storeId, url);
  };

  return (
    <section id="ai-diagnosis" className="relative overflow-hidden py-16 sm:py-24">
      <div className="absolute inset-0 bg-[#07332f]" />
      <div className="absolute inset-0 bg-gradient-to-br from-abody-teal/50 via-[#07332f] to-[#021716]" />
      <div
        aria-hidden
        className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-abody-teal/35 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -left-10 -bottom-16 h-48 w-48 rounded-full bg-teal-200/20 blur-3xl"
      />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {!started && (
          <div className="text-center text-white">
            <p className="mb-5 flex items-center justify-center gap-3 text-[11px] sm:text-xs font-bold tracking-[0.38em] text-teal-100/90">
              <span className="h-px w-8 sm:w-12 bg-teal-100/50" />
              AI DIAGNOSIS
              <span className="h-px w-8 sm:w-12 bg-teal-100/50" />
            </p>
            <div className="mx-auto mb-5 w-14 h-14 rounded-2xl bg-white/10 ring-1 ring-white/20 flex items-center justify-center">
              <Brain className="w-7 h-7 text-teal-100" strokeWidth={1.6} />
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold leading-relaxed tracking-wide mb-4">
              AIボディメイク診断
            </h2>
            <p className="text-sm sm:text-base text-white/80 mb-6 leading-relaxed max-w-xl mx-auto">
              きっかけ・期間・通い方を答えると、3ヶ月後・半年後の変化の目安を出します。
              <br />
              結果を持って、プロのトレーナーに相談できます。
            </p>
            <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
              {["無料", "約1分", "3ヶ月・半年後の目安"].map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs sm:text-sm tracking-wide backdrop-blur-sm"
                >
                  {label}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setStarted(true)}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-w-[260px] px-10 py-4 rounded-2xl bg-white text-[#07332f] text-base sm:text-lg font-bold shadow-lg hover:bg-teal-50 transition-colors"
            >
              無料で診断をはじめる
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {started && !done && current && (
          <div className="bg-white rounded-3xl border border-neutral-100 shadow-soft p-6 sm:p-8">
            <p className="text-abody-teal text-xs font-bold mb-2">
              Q{step + 1} / {QUESTIONS.length}
            </p>
            <div className="h-1.5 rounded-full bg-neutral-100 mb-6 overflow-hidden">
              <div
                className="h-full bg-abody-teal transition-all"
                style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
              />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-neutral-900 mb-5">{current.title}</h3>

            {current.type === "choice" && (
              <div className="space-y-3">
                {current.options.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => selectOption(option.id)}
                    className="w-full text-left px-4 py-3.5 rounded-2xl border border-neutral-200 hover:border-abody-teal hover:bg-abody-teal/5 font-medium text-neutral-800 transition-colors"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}

            {current.type === "body" && (
              <div className="space-y-4">
                <label className="block">
                  <span className="text-sm text-neutral-600">身長（cm）</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    min={120}
                    max={220}
                    value={answers.height ?? ""}
                    onChange={(e) => setAnswers({ ...answers, height: e.target.value })}
                    className="mt-1 w-full h-12 px-4 rounded-2xl border border-neutral-200 focus:border-abody-teal focus:ring-2 focus:ring-abody-teal/20 outline-none"
                    placeholder="例: 170"
                  />
                </label>
                <label className="block">
                  <span className="text-sm text-neutral-600">体重（kg）</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    min={30}
                    max={200}
                    value={answers.weight ?? ""}
                    onChange={(e) => setAnswers({ ...answers, weight: e.target.value })}
                    className="mt-1 w-full h-12 px-4 rounded-2xl border border-neutral-200 focus:border-abody-teal focus:ring-2 focus:ring-abody-teal/20 outline-none"
                    placeholder="例: 65"
                  />
                </label>
                {bodyError && <p className="text-sm text-red-600">{bodyError}</p>}
                <button
                  type="button"
                  onClick={submitBody}
                  className="w-full h-12 rounded-2xl bg-abody-teal text-white font-bold hover:bg-abody-teal-dark"
                >
                  次へ
                </button>
              </div>
            )}

            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="mt-5 text-sm text-neutral-500 hover:text-neutral-800"
              >
                前の質問に戻る
              </button>
            )}
          </div>
        )}

        {done && diagnosis && (
          <div className="bg-white rounded-3xl border border-neutral-100 shadow-soft p-6 sm:p-8">
            <p className="text-abody-teal text-xs font-bold tracking-widest mb-2">YOUR DIAGNOSIS</p>
            <h3 className="text-lg sm:text-xl font-bold text-neutral-900 mb-4 leading-relaxed">
              {diagnosis.headline}
            </h3>
            <p className="text-abody-teal font-bold text-base sm:text-lg mb-3">{diagnosis.plan}</p>
            <p className="text-xs font-bold text-neutral-500 mb-2">通い方は、どちらでもOK</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5">
              <div className="rounded-2xl border border-abody-teal/25 bg-abody-teal/5 px-4 py-3 text-center">
                <p className="text-sm font-bold text-neutral-900">30分受け放題</p>
                <p className="text-[11px] text-neutral-500 mt-0.5">通いたいだけ通える</p>
              </div>
              <div className="rounded-2xl border border-abody-teal/25 bg-abody-teal/5 px-4 py-3 text-center">
                <p className="text-sm font-bold text-neutral-900">月60分4回＋30分2回</p>
                <p className="text-[11px] text-neutral-500 mt-0.5">長めと短めを組み合わせる</p>
              </div>
            </div>
            <div className="space-y-3 text-sm sm:text-base text-neutral-700 leading-relaxed mb-5">
              {diagnosis.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="text-sm bg-neutral-50 rounded-2xl px-4 py-3 text-neutral-800 mb-4">
              <span className="font-bold">進め方の目安：</span>
              {diagnosis.weekly}
            </p>

            {diagnosis.weight && (
              <div className="rounded-2xl border border-neutral-200 p-4 mb-4">
                <p className="text-xs font-bold text-neutral-500 mb-2">体重の目安</p>
                <p className="text-2xl font-bold text-neutral-900">
                  いま {diagnosis.weight.currentKg}
                  <span className="text-base font-semibold text-neutral-500"> kg</span>
                </p>
                {diagnosis.bmi != null && (
                  <p className="text-xs text-neutral-500 mt-1">BMI {diagnosis.bmi.toFixed(1)}</p>
                )}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-abody-teal/5 px-3 py-2">
                    <p className="text-[11px] font-bold text-abody-teal">3ヶ月後</p>
                    <p className="text-sm font-bold text-neutral-900">
                      {diagnosis.weight.month3.minKg}〜{diagnosis.weight.month3.maxKg}kg
                    </p>
                    <p className="text-xs text-neutral-600">
                      {formatWeightChangeLabel(
                        diagnosis.weight.kind,
                        diagnosis.weight.month3.changeMin,
                        diagnosis.weight.month3.changeMax
                      )}
                    </p>
                  </div>
                  <div className="rounded-xl bg-neutral-50 px-3 py-2">
                    <p className="text-[11px] font-bold text-neutral-500">半年後</p>
                    <p className="text-sm font-bold text-neutral-900">
                      {diagnosis.weight.month6.minKg}〜{diagnosis.weight.month6.maxKg}kg
                    </p>
                    <p className="text-xs text-neutral-600">
                      {formatWeightChangeLabel(
                        diagnosis.weight.kind,
                        diagnosis.weight.month6.changeMin,
                        diagnosis.weight.month6.changeMax
                      )}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3 mb-6">
              <div className="rounded-2xl border border-abody-teal/20 bg-abody-teal/5 p-4">
                <p className="text-xs font-bold text-abody-teal mb-1">3ヶ月後</p>
                <p className="text-sm text-neutral-800 leading-relaxed">{diagnosis.month3}</p>
              </div>
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
                <p className="text-xs font-bold text-neutral-500 mb-1">半年後</p>
                <p className="text-sm text-neutral-800 leading-relaxed">{diagnosis.month6}</p>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-sm font-bold text-neutral-900 mb-3">実際の会員様は、こんな通い方でこんな結果が出ています</p>
              <div className="space-y-3">
                {diagnosis.cases.map((c) => (
                  <div key={c.name} className="rounded-2xl border border-neutral-100 p-4">
                    <p className="font-bold text-neutral-900 text-sm mb-1">{c.name}</p>
                    <p className="text-xs text-neutral-500 mb-2">通い方：{c.habit}</p>
                    <p className="text-sm text-neutral-700 leading-relaxed">{c.result}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-neutral-500 mb-2">
              ※数字は目安です。体質・食事・睡眠で差が出ます。詳細は体験でトレーナーが確認します。
            </p>
            <p className="text-[11px] text-neutral-400 mb-6">60分受け放題プランもある</p>

            {!pickingStore ? (
              <button
                type="button"
                onClick={() => setPickingStore(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-abody-teal text-white font-bold shadow-soft hover:bg-abody-teal-dark transition-colors"
              >
                この内容を元にプロのトレーナーに相談する
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <div>
                <p className="text-sm font-bold text-neutral-900 mb-3">体験もしくは相談する店舗を選んでください</p>
                <p className="text-xs text-neutral-500 mb-4">
                  診断結果をコピーして公式LINEを開きます。トークに貼ると、この内容をもとに体験の案内ができます。
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CAMPAIGN_STORES.map((store) => (
                    <button
                      key={store.id}
                      type="button"
                      onClick={() => consult(store.id)}
                      className={`h-12 rounded-xl font-semibold ${store.buttonClass}`}
                    >
                      {store.name}の公式LINE
                    </button>
                  ))}
                </div>
                {copied && (
                  <p className="mt-3 flex items-center gap-1.5 text-sm text-abody-teal font-medium">
                    <Check className="w-4 h-4" />
                    診断結果をコピーしました。LINEに貼り付けて送ってください。
                  </p>
                )}
              </div>
            )}

            <button type="button" onClick={reset} className="mt-5 block text-center w-full text-sm text-neutral-500">
              もう一度診断する
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
