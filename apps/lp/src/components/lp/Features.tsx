"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Dumbbell } from "lucide-react";
import Image from "next/image";

/** 写真は public/features/ の同名ファイルを差し替えるだけで更新できます。 */
const PHOTOS = {
  training: "/features/training.png",
  stretch: "/features/stretch.jpg",
  pilates: "/features/pilates.png",
  continue: "/features/continue.png",
  goalMuscle: "/features/goal-muscle.jpg",
  goalFlexibility: "/features/goal-flexibility.jpg",
  goalPosture: "/features/goal-posture.jpg",
  goalDiet: "/features/goal-diet.jpg",
} as const;

const SERVICES = [
  {
    no: "01",
    title: "パーソナルトレーニング",
    photo: PHOTOS.training,
    alt: "パーソナルトレーニングの様子",
    points: ["個室のプライベート空間", "毎回マンツーマン", "オリジナルメニュー"],
  },
  {
    no: "02",
    title: "パーソナルストレッチ",
    photo: PHOTOS.stretch,
    alt: "パーソナルストレッチの様子",
    points: [
      "調子が悪い日は、今日はストレッチ",
      "週2回トレーニング＋週1回ストレッチで機能性アップ",
    ],
  },
  {
    no: "03",
    title: "マシンピラティス",
    photo: PHOTOS.pilates,
    alt: "マシンピラティスの様子",
    points: [
      "マンツーマン or 少人数",
      "体幹強化",
      "姿勢改善",
      "膝・腰に負担なく鍛えることもできる",
    ],
  },
] as const;

const REASONS = [
  { photo: "/features/continue-line.jpg", title: "ラインで簡単予約&リマインド", points: ["ラインで簡単に予約できる", "通うタイミングを逃さない"] },
  { photo: "/features/continue-private.jpg", title: "個室でマンツーマン", points: ["周りの目を気にせず集中できる", "毎回トレーナーがついてメニューを組む"] },
  { photo: "/features/continue-session.jpg", title: "毎回届くセッション内容とアンケート", points: ["やったこと・感じたことがその場で残ります"] },
  { photo: PHOTOS.continue, title: "トレーナーからのフィードバック", points: ["自分の頑張りや成長を、毎回実感できます"] },
  { photo: "/features/continue-karte.jpg", title: "マイカルテで成長が見える", points: ["体型のビフォーアフターを確認できる", "重量の伸びを確認できる"] },
  { photo: "/features/continue-bodycare.jpg", title: "ピラティスやパーソナルストレッチも受け放題", points: ["柔軟性や体幹アップも同じ料金内", "調子に合わせてメニューを切り替えられる"] },
  { photo: "/features/continue-place.jpg", title: "他店舗利用やオンラインセッションも可能", points: ["受け放題のマンツーマンはそのまま", "近くに行く日は、近くの店舗でセッション", "雨の日は自宅からオンラインに切り替えられる"] },
];

const GOALS = [
  {
    photo: PHOTOS.goalMuscle,
    alt: "筋力トレーニングの様子",
    want: "バルクアップ、筋力アップするなら",
    plan: "パーソナルトレーニングメイン受け放題",
  },
  {
    photo: PHOTOS.goalFlexibility,
    alt: "ストレッチで体を整える様子",
    want: "筋力だけでなく、体を柔らかくしたい",
    plan: "パーソナルトレーニングとパーソナルストレッチで受け放題",
  },
  {
    photo: PHOTOS.goalPosture,
    alt: "ピラティスで姿勢を整える様子",
    want: "体幹も鍛えて姿勢改善したい",
    plan: "パーソナルトレーニングとピラティスで受け放題",
  },
  {
    photo: PHOTOS.goalDiet,
    alt: "食事とトレーニングで減量するイメージ",
    want: "減量・ダイエットしたい",
    plan: "トレーニングと食事パーソナルで受け放題",
    note: "無理なく減量して、リバウンドを防ぐ。",
  },
] as const;

function PhotoFrame({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-neutral-200 ${className}`}>
      <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 560px" />
    </div>
  );
}

function ReasonCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  function go(index: number) {
    const el = track.current;
    if (!el) return;
    const next = (index + REASONS.length) % REASONS.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  const arrow = "w-10 h-10 p-0 rounded-full border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 flex items-center justify-center";
  return (
    <div className="bg-neutral-50 py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-center text-abody-teal text-xs font-bold tracking-widest mb-3">CONTINUE</p>
        <h2 className="text-xl sm:text-2xl font-bold text-center mb-8">継続できる仕組み</h2>
        <div ref={track} className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
          onScroll={({ currentTarget: el }) => setCurrent(Math.max(0, Math.min(REASONS.length - 1, Math.round(el.scrollLeft / el.clientWidth))))}>
          {REASONS.map((item, i) => (
            <article key={item.title} className="flex-[0_0_100%] min-w-0 snap-center px-1">
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div className="relative mb-2.5 mr-2.5">
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-abody-teal to-[#07332f] translate-x-2 translate-y-2" />
                  <PhotoFrame src={item.photo} alt={item.title} className="aspect-[16/9] rounded-3xl shadow-soft bg-white [&_img]:object-contain" />
                </div>
                <div>
                  <p className="text-abody-teal font-bold text-sm mb-2">0{i + 1}</p>
                  <h3 className="text-xl sm:text-2xl font-bold mb-5">{item.title}</h3>
                  <ul className="space-y-3 text-sm sm:text-base list-disc pl-4 marker:text-abody-teal">
                    {item.points.map(point => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-center gap-2">
          <button type="button" className={arrow} aria-label="前へ" onClick={() => go(current - 1)}><ChevronLeft /></button>
          {REASONS.map((item, i) => (
            <button key={item.title} type="button" aria-label={item.title} aria-pressed={current === i}
              className={`rounded-full p-0 h-2 ${current === i ? "w-6 bg-abody-teal" : "w-2 bg-neutral-300"}`} onClick={() => go(i)} />
          ))}
          <button type="button" className={arrow} aria-label="次へ" onClick={() => go(current + 1)}><ChevronRight /></button>
        </div>
        <p className="mt-3 text-center text-xs text-neutral-500">{current + 1} / {REASONS.length}</p>
      </div>
    </div>
  );
}

export function LPFeatures() {
  return (
    <section id="features" className="bg-white">
      <div className="relative overflow-hidden px-6 py-16 sm:py-24 text-center text-white bg-gradient-to-br from-[#11675e] via-[#07332f] to-[#021716]">
        <div className="absolute -left-1/4 top-0 h-full w-1/2 rotate-12 bg-gradient-to-b from-white/10 to-transparent" />
        <p className="mb-5 text-xs font-bold tracking-[0.38em] text-teal-100">FEATURES</p>
        <h2 className="text-2xl sm:text-4xl font-bold leading-relaxed tracking-wide">
          Abodyは、<span className="text-teal-200">料金内</span>で<br className="sm:hidden" />全部受け放題。
        </h2>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {["パーソナル", "ストレッチ", "ピラティス"].map(item => <span key={item} className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs sm:text-sm">{item}</span>)}
        </div>
        <p className="mt-5 text-sm sm:text-base text-white/70">追加料金なく通い放題。</p>
      </div>
      <div className="bg-[#f4faf8] px-4 sm:px-6 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto space-y-16 sm:space-y-24">
          {SERVICES.map((service, i) => (
            <article key={service.no} className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className={i % 2 ? "md:order-2 ml-2.5" : "mr-2.5"}>
                <div className="relative mb-2.5">
                  <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br from-abody-teal to-[#07332f] translate-y-2 ${i % 2 ? "-translate-x-2" : "translate-x-2"}`} />
                  <div className="relative overflow-hidden aspect-[16/10] rounded-3xl shadow-soft">
                    <Image src={service.photo} alt={service.alt} fill className={i === 1 ? "object-cover object-[center_32%]" : "object-cover"} sizes="(max-width: 768px) 100vw, 560px" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07332f]/90 via-[#07332f]/25 to-transparent" />
                    <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
                      <p className="text-abody-teal font-bold text-sm mb-1">{service.no}</p>
                      <h3 className="text-white text-xl sm:text-2xl font-bold">{service.title}</h3>
                    </div>
                  </div>
                </div>
              </div>
              <ul className="space-y-4">
                {service.points.map(point => (
                  <li key={point} className="flex gap-3 text-sm sm:text-base text-neutral-700 border-b border-abody-teal/15 pb-4 last:border-0 last:pb-0">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-abody-teal" />{point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
      <ReasonCarousel />
      <div className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-abody-teal text-xs font-bold tracking-widest mb-3">YOUR PLAN</p>
          <h2 className="text-xl sm:text-2xl font-bold text-center leading-relaxed mb-10 sm:mb-14">
            自分にあったパーソナルで<br />最短でボディメイク
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            {GOALS.map((goal) => (
              <article
                key={goal.want}
                className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-neutral-100 shadow-soft"
              >
                <PhotoFrame
                  src={goal.photo}
                  alt={goal.alt}
                  className="aspect-[16/9] group-hover:[&_img]:scale-105 [&_img]:transition-transform [&_img]:duration-500"
                />
                <div className="p-3 sm:p-6">
                  <div className="flex items-start gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                    <Dumbbell className="w-4 h-4 text-abody-teal mt-1 shrink-0" strokeWidth={1.8} />
                    <h3 className="font-bold text-neutral-900 text-xs sm:text-base leading-snug">
                      {goal.want}
                    </h3>
                  </div>
                  <p className="text-abody-teal font-bold text-xs sm:text-base leading-snug">
                    {goal.plan}
                  </p>
                  {"note" in goal && goal.note && (
                    <p className="text-neutral-500 text-xs sm:text-sm mt-2">{goal.note}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
