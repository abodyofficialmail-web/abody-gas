import { LINE_URL_RECRUIT } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";
import { Building2, ChevronDown, Dumbbell, GraduationCap, Smartphone, TrendingUp } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "採用情報｜ABODY",
  description:
    "上野店・桜木町店・新宿店でパーソナルトレーナーとピラティスインストラクターを募集。正社員は月給28万円〜、業務委託は時給1,700円〜、インセンティブ30%〜。",
};

const POINTS = [
  {
    icon: Dumbbell,
    title: "月100本以上のセッションも可能",
    text: "豊富な指導経験を積める環境",
  },
  {
    icon: GraduationCap,
    title: "未経験から成長できる",
    text: "定期的な研修・技術指導",
  },
  {
    icon: Smartphone,
    title: "SNS集客・営業も学べる",
    text: "指導以外のスキルも身につく",
  },
  {
    icon: TrendingUp,
    title: "店舗責任者を目指せる",
    text: "店舗運営・マネジメントに挑戦",
  },
  {
    icon: Building2,
    title: "将来の独立・開業を応援",
    text: "店舗展開に関われる環境",
  },
] as const;

const TEAM = [
  { src: "/recruit-1.png", alt: "マシンで指導するトレーナー", caption: "日々のセッション" },
  { src: "/recruit-2.png", alt: "フォームを確認するトレーナー", caption: "マンツーマン指導" },
  { src: "/recruit-3.png", alt: "並んで立つ3人のトレーナー", caption: "一緒に働く仲間" },
  { src: "/recruit-4.png", alt: "ジムで立つトレーナー", caption: "店舗でのトレーニング" },
] as const;

const STORES = [
  {
    name: "上野店",
    access: "上野駅 徒歩3分",
    roles: "トレーナー・ピラティス",
    image: "/features/stretch.jpg",
    alt: "上野店のトレーニング風景",
  },
  {
    name: "桜木町店",
    access: "桜木町駅 徒歩1分",
    roles: "トレーナー・ピラティス",
    image: "/features/pilates.png",
    alt: "桜木町店のトレーニング風景",
  },
  {
    name: "新宿店",
    access: "新宿駅 徒歩5分",
    roles: "トレーナー・ピラティス",
    image: "/features/training.png",
    alt: "新宿店のトレーニング風景",
  },
] as const;

const REQUIREMENTS = [
  {
    label: "募集職種",
    lines: ["パーソナルトレーナー", "ピラティスインストラクター"],
  },
  {
    label: "募集店舗",
    lines: ["上野店・新宿店・桜木町店"],
  },
  {
    label: "契約形態",
    lines: ["正社員・業務委託"],
  },
  {
    label: "給与・報酬",
    lines: ["月給28万円〜", "時給1,700円〜", "インセンティブ30%〜"],
  },
  {
    label: "勤務時間",
    lines: ["10:00〜22:00（シフト制）", "週2日〜・1日4時間〜", "希望休申請可能"],
  },
  {
    label: "仕事内容",
    lines: [
      "パーソナルトレーニング指導",
      "ピラティス指導",
      "食事アドバイス",
      "顧客サポート",
      "SNS発信",
      "店舗運営サポート",
    ],
    bullets: true,
  },
  {
    label: "待遇",
    lines: ["交通費支給", "正社員は社会保険完備", "休憩は6時間以上で45分、8時間以上で60分（休憩中も時給）"],
  },
  {
    label: "応募条件",
    lines: ["20〜35歳", "トレーニングが好きな方", "未経験でも応募できます"],
  },
] as const;

function Jump({ href }: { href: string }) {
  return (
    <div className="relative z-10 -mb-5 flex justify-center">
      <a
        href={href}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 shadow-soft"
        aria-label="次のセクションへ"
      >
        <ChevronDown className="h-5 w-5" />
      </a>
    </div>
  );
}

export default function RecruitPage() {
  return (
    <main className="bg-[#f3f6f7] pb-16 text-neutral-800">
      <header className="flex items-center justify-between bg-white px-5 py-4 sm:px-8">
        <Link href="/" className="text-lg font-bold tracking-tight text-neutral-900">
          Abody
        </Link>
        <p className="text-xs font-semibold tracking-[0.18em] text-neutral-700">RECRUIT</p>
      </header>

      <section className="bg-[#12343c] text-white">
        <div className="px-5 pb-8 pt-10 sm:px-8 sm:pt-14">
          <p className="text-sm font-medium text-white/90">上野店・桜木町店・新宿店 採用強化中</p>
          <h1 className="mt-3 text-[1.7rem] font-bold leading-snug tracking-wide sm:text-4xl">
            好きな筋トレを、
            <br />
            自分のキャリアに。
          </h1>
          <p className="mt-4 text-sm text-white/80">
            パーソナルトレーナー・ピラティスインストラクター募集
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white px-3 py-4 text-neutral-900 sm:px-4">
              <p className="text-sm font-medium">正社員</p>
              <p className="mt-1 whitespace-nowrap text-[17px] font-bold leading-tight text-abody-teal sm:text-2xl">
                月給28万円〜
              </p>
            </div>
            <div className="rounded-xl bg-white px-3 py-4 text-neutral-900 sm:px-4">
              <p className="text-sm font-medium">業務委託</p>
              <p className="mt-1 whitespace-nowrap text-[17px] font-bold leading-tight text-abody-teal sm:text-2xl">
                時給1,700円〜
              </p>
            </div>
            <div className="col-span-2 rounded-xl bg-[#fff6d8] px-4 py-4 text-neutral-900 ring-2 ring-[#f5c542]">
              <p className="text-sm font-bold">インセンティブ</p>
              <p className="mt-1 text-2xl font-bold leading-tight text-[#c2410c] sm:text-3xl">30%〜</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {["未経験歓迎", "副業OK", "研修充実", "独立支援"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/25 px-3 py-1 text-xs text-white/90"
              >
                {tag}
              </span>
            ))}
          </div>

          <a
            href={LINE_URL_RECRUIT}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex flex-col items-center justify-center rounded-lg bg-[#22c55e] px-4 py-4 text-center text-white transition-colors hover:bg-[#16a34a]"
          >
            <span className="text-base font-bold sm:text-lg">LINEで気軽に相談する</span>
            <span className="mt-0.5 text-xs text-white/90">まずはお話だけでも大歓迎！</span>
          </a>
        </div>
      </section>
      <Jump href="#why" />

      <section id="why" className="bg-white px-5 pb-12 pt-12 sm:px-8">
        <p className="text-center text-xs font-semibold tracking-[0.2em] text-neutral-400">WHY ABODY?</p>
        <h2 className="mt-2 text-center text-xl font-bold text-neutral-900 sm:text-2xl">
          Abodyで働く5つの魅力
        </h2>
        <ul className="mx-auto mt-8 max-w-xl space-y-5">
          {POINTS.map((point) => (
            <li key={point.title} className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-abody-teal">
                <point.icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold text-neutral-900 sm:text-base">{point.title}</span>
                <span className="mt-0.5 block text-xs text-neutral-500 sm:text-sm">{point.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
      <Jump href="#team" />

      <section id="team" className="bg-[#f3f6f7] px-5 pb-12 pt-12 sm:px-8">
        <p className="text-center text-xs font-semibold tracking-[0.2em] text-neutral-400">OUR TEAM</p>
        <h2 className="mt-2 text-center text-xl font-bold text-neutral-900 sm:text-2xl">一緒に働く仲間たち</h2>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {TEAM.map((photo) => (
            <figure key={photo.src}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-200">
                <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 460px" />
              </div>
              <figcaption className="mt-2 text-sm text-neutral-600">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 text-center text-sm font-bold text-neutral-700">スタッフ平均年齢28歳</p>
        <p className="mx-auto mt-2 max-w-md text-center text-sm leading-relaxed text-neutral-600">
          店舗を越えて交流し、お互いに成長できる環境を大切にしています。
        </p>
      </section>
      <Jump href="#message" />

      <section id="message" className="bg-[#eef3f4] px-5 pb-10 pt-12 sm:px-8">
        <p className="text-center text-xs font-semibold tracking-[0.2em] text-neutral-400">MESSAGE</p>
        <h2 className="mt-3 text-center text-xl font-bold leading-snug text-neutral-900 sm:text-2xl">
          トレーニングを、
          <br />
          もっと身近な存在に。
        </h2>
        <div className="mx-auto mt-6 max-w-xl space-y-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
          <p>
            僕たちAbodyは、初心者の方でもトレーニングを身近に感じ、運動が自然と生活の一部になるような環境をつくりたいと思っています。
          </p>
          <p>「運動が苦手」「続けられない」「頑張っているのに効果を実感できない」</p>
          <p>
            そんな方を一人でも減らし、トレーニングを通じて身体が変わる喜びや、運動する楽しさを知っていただくことが、僕たちの目指す未来です。
          </p>
          <p>Abodyは現在、年間2〜3店舗のペースで店舗展開を進めています。</p>
          <p>
            今後も「日本一継続しやすいパーソナルジム」を目指し、より多くの方にAbodyのサービスを届けられるよう、積極的に店舗を拡大していく予定です。
          </p>
          <p>そして、会社の成長とともに、働くスタッフ一人ひとりにも成長してほしいと思っています。</p>
          <p>
            トレーナーとしてのスキルアップはもちろん、店舗運営やマネジメント、新店舗の立ち上げなど、それぞれの目標や夢に挑戦できる環境をつくっていきたいです。
          </p>
          <p>まだまだ成長途中のAbodyだからこそ、一緒に挑戦できることがたくさんあります。</p>
          <p>僕たちの想いに共感し、これからのAbodyを一緒につくってくれる仲間をお待ちしています！</p>
          <p className="text-right text-sm text-neutral-800">代表　ともき</p>
        </div>
      </section>

      <section id="stores" className="bg-[#e7eef0] px-5 py-8 sm:px-8">
        <h2 className="text-center text-lg font-bold text-neutral-900">募集店舗</h2>
        <ul className="mx-auto mt-5 max-w-xl divide-y divide-neutral-300/70">
          {STORES.map((store) => (
            <li key={store.name} className="flex items-center gap-4 py-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-neutral-200">
                <Image src={store.image} alt={store.alt} fill className="object-cover" sizes="64px" />
              </div>
              <div>
                <p className="font-bold text-neutral-900">{store.name}</p>
                <p className="mt-0.5 text-sm text-neutral-600">{store.access}</p>
                <p className="text-sm text-neutral-600">{store.roles}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white px-5 py-8 sm:px-8">
        <h2 className="text-center text-lg font-bold text-neutral-900">まずはお気軽にご相談ください</h2>
        <a
          href={LINE_URL_RECRUIT}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-5 flex max-w-xl items-center justify-center rounded-lg bg-[#0f6f78] px-4 py-4 text-base font-bold text-white transition-colors hover:bg-[#0c5960]"
        >
          面接に応募する
        </a>
        <a
          href={LINE_URL_RECRUIT}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-4 block max-w-xl text-center text-sm font-medium text-abody-teal underline-offset-4 hover:underline"
        >
          店舗見学を希望する
        </a>

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-neutral-200 px-4 py-8 sm:px-8">
          <p className="text-center text-xs font-medium tracking-[0.22em] text-neutral-400">RECRUITMENT</p>
          <h3 className="mt-1 text-center text-2xl font-bold text-neutral-900">募集要項</h3>
          <span className="mx-auto mt-2 block h-0.5 w-10 bg-abody-teal" />
          <dl className="mt-6 divide-y divide-neutral-200">
            {REQUIREMENTS.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[5.75rem_1fr] gap-x-4 py-5 text-sm sm:grid-cols-[8.5rem_1fr] sm:text-base"
              >
                <dt className="font-medium text-neutral-800">{row.label}</dt>
                <dd className="space-y-1 text-neutral-700">
                  {row.lines.map((line) => (
                    <p key={line}>{"bullets" in row && row.bullets ? `・${line}` : line}</p>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
