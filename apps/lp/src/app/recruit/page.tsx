import Image from "next/image";
import Link from "next/link";
import { Building2, ChevronDown, Dumbbell, GraduationCap, MapPin, Smartphone, TrendingUp } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { RecruitLineLink, RecruitStickyBar } from "./RecruitActions";

export const metadata: Metadata = {
  title: "採用情報｜ABODY",
  description: "上野店・新宿店・桜木町店でトレーナー、ピラティスインストラクターを募集。未経験歓迎。店舗見学や働き方の相談も受付中。",
};

const POINTS = [
  { icon: Dumbbell, title: "月100本以上のセッションも可能", text: "受け放題のジムで、さまざまなお客様の指導経験を積めます。" },
  { icon: GraduationCap, title: "未経験からスタートできる", text: "定期的な研修を通じて、指導技術や接客を学べます。" },
  { icon: Smartphone, title: "SNS集客・営業も学べる", text: "トレーナーとして選ばれる力を身につけられます。" },
  { icon: TrendingUp, title: "年間2〜3店舗の出店", text: "店舗責任者や新店舗の立ち上げにも挑戦できます。" },
  { icon: Building2, title: "将来の独立・開業を応援", text: "店舗運営やマネジメントなど、将来につながる経験を積めます。" },
] as const;

const TEAM = [
  { src: "/recruit/photos/cleanup.webp", alt: "地域の清掃活動に参加するAbodyのスタッフ", caption: "地域のゴミ拾い活動", fit: "object-cover object-[50%_56%]" },
  { src: "/recruit/photos/partners.webp", alt: "ジムで並ぶ2人のトレーナー", caption: "トレーナー同士の交流", fit: "object-cover object-[50%_30%]" },
  { src: "/recruit-3.png", alt: "並んで立つ3人のAbodyトレーナー", caption: "一緒に働く仲間", fit: "object-cover object-center" },
  { src: "/recruit/photos/competition.webp", alt: "ボディコンテストのステージに立つトレーナー", caption: "競技経験も活かせる環境", fit: "object-contain bg-neutral-900" },
] as const;

const STORES = ["新宿店", "桜木町店（横浜）", "上野店"] as const;

const FAQS = [
  { q: "トレーナー未経験でも応募できますか？", a: "未経験の方も歓迎しています。定期的な研修を通じて指導技術や接客を学べます。" },
  { q: "筋トレや競技の経験を活かせますか？", a: "日頃のトレーニング経験や競技経験を活かしたい方も大歓迎です。これまでの経験をぜひお聞かせください。" },
  { q: "副業・ダブルワークはできますか？", a: "働き方のご相談が可能です。契約形態ごとの条件や勤務可能日数について、LINEでご相談ください。" },
  { q: "研修ではどんなことを学べますか？", a: "トレーニング指導や接客などを学びます。研修の期間や具体的な内容は面談時にご案内します。" },
  { q: "店舗責任者を目指せますか？", a: "店舗展開に伴い、指導だけでなく店舗運営・教育・マネジメントに挑戦できる環境づくりを進めています。" },
  { q: "すぐに転職する予定がなくても相談できますか？", a: "店舗見学や働き方の相談だけでも大歓迎です。気軽に求人専用LINEからご連絡ください。" },
] as const;

function Heading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return <div className="text-center">
    <p className="text-xs font-semibold tracking-[0.18em] text-[#0f766e]">{eyebrow}</p>
    <h2 className="mt-2 text-2xl font-bold leading-snug text-neutral-900 sm:text-3xl">{children}</h2>
  </div>;
}

const green = "flex min-h-[48px] items-center justify-center rounded-xl bg-[#087c46] px-4 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-[#056338] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087c46]";
const teal = "flex min-h-[48px] items-center justify-center rounded-xl bg-[#0f6f78] px-4 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-[#0c5960] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6f78]";

export default function RecruitPage() {
  return (
    <main className="bg-[#f3f6f7] pb-28 text-neutral-800 sm:pb-0">
      <header className="flex items-center justify-between bg-white px-5 py-4 sm:px-8">
        <Link href="/" className="text-lg font-bold tracking-tight text-neutral-900">Abody</Link>
        <a href="#requirements" className="rounded-md px-2 py-1 text-sm font-medium text-[#0f6f78] hover:underline">募集要項を見る</a>
      </header>

      <section className="bg-[#12343c] px-5 pb-7 pt-5 text-white sm:px-8 sm:py-10">
        <div className="grid gap-5 sm:grid-cols-2 sm:items-center">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#284b52] sm:order-2 sm:aspect-[4/3]">
            <Image src="/recruit/photos/stretch.webp" alt="笑顔でストレッチをサポートするAbodyのトレーナー" fill priority className="object-cover object-[50%_24%]" sizes="(max-width: 640px) 100vw, 460px" />
          </div>
          <div className="sm:order-1">
            <p className="text-sm font-medium text-[#b8e7e6]">新宿・桜木町・上野 採用強化中</p>
            <h1 className="mt-2 !mb-2 !text-left text-[1.75rem] font-bold tracking-tight sm:text-4xl">好きな筋トレを、<br />自分のキャリアに。</h1>
            <p className="text-sm leading-relaxed text-white/90">パーソナルトレーナー・ピラティスインストラクター募集</p>
            <p className="mt-3 text-sm font-medium text-white">未経験歓迎／トレーニング・競技経験者歓迎</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <a href="#requirements" className="rounded-xl bg-white p-3 text-neutral-900 hover:bg-teal-50 sm:p-4">
            <p className="text-xs font-medium">正社員</p>
            <p className="mt-1 text-xl font-bold tracking-tight text-[#0f766e] sm:text-3xl">月給28万円〜</p>
          </a>
          <a href="#requirements" className="rounded-xl bg-white p-3 text-neutral-900 hover:bg-teal-50 sm:p-4">
            <p className="text-xs font-medium">業務委託</p>
            <p className="mt-1 text-xl font-bold tracking-tight text-[#0f766e] sm:text-3xl">時給1,700円〜</p>
          </a>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-white/80">インセンティブあり。給与・報酬の適用条件や勤務条件は個別にご案内します。</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {["未経験歓迎", "研修あり", "副業相談可", "店舗運営・独立を目指せる"].map(tag => <span key={tag} className="rounded-full border border-white/30 px-3 py-1 text-xs text-white">{tag}</span>)}
        </div>
        <RecruitLineLink intent="consult" location="hero" className={green + " mt-5 text-base"}>LINEで応募・相談する</RecruitLineLink>
        <p className="mt-2 text-center text-xs text-white/90">まずはお話や店舗見学だけでも大歓迎！</p>
      </section>

      <section id="why" className="bg-white px-5 py-10 sm:px-8 sm:py-12">
        <Heading eyebrow="WHY ABODY?">Abodyで働く5つの魅力</Heading>
        <ul className="mx-auto mt-6 max-w-2xl divide-y divide-neutral-100">
          {POINTS.map(point => <li key={point.title} className="flex items-start gap-3 py-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0f766e]"><point.icon className="h-6 w-6" aria-hidden="true" /></span>
            <div className="min-w-0">
              <h3 className="text-base font-bold text-neutral-900">{point.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-neutral-600">{point.text}</p>
            </div>
          </li>)}
        </ul>
      </section>

      <section id="requirements" className="scroll-mt-4 bg-[#eef3f4] px-5 py-10 sm:px-8">
        <Heading eyebrow="RECRUITMENT">募集要項</Heading>
        <p className="mt-2 text-center text-sm text-neutral-600">ご希望に合わせて契約形態を相談できます。</p>
        <div className="mx-auto mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
          <article className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <h3 className="!mb-0 bg-[#0f6f78] px-5 py-3 text-center text-lg font-bold text-white">正社員</h3>
            <div className="p-5"><p className="text-3xl font-bold text-[#0f766e]">月給28万円〜</p><p className="mt-1 text-xs text-neutral-600">適用条件・試用期間は個別にご案内</p>
              <ul className="mt-4 divide-y divide-neutral-200 text-sm text-neutral-700"><li className="py-3">社会保険完備</li><li className="py-3">交通費支給</li><li className="py-3">シフト制</li><li className="py-3">休日・勤務時間は面談時にご案内</li></ul>
            </div>
          </article>
          <article className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <h3 className="!mb-0 bg-[#354b53] px-5 py-3 text-center text-lg font-bold text-white">業務委託</h3>
            <div className="p-5"><p className="text-3xl font-bold text-[#0f766e]">時給1,700円〜</p><p className="mt-1 text-xs text-neutral-600">報酬の適用条件は個別にご案内</p>
              <ul className="mt-4 divide-y divide-neutral-200 text-sm text-neutral-700"><li className="py-3">勤務日数・時間は相談可能</li><li className="py-3">副業・ダブルワーク相談可</li><li className="py-3">交通費・報酬の条件は面談時にご案内</li><li className="py-3">希望休の相談可</li></ul>
            </div>
          </article>
        </div>
        <dl className="mx-auto mt-4 max-w-3xl divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white px-4 sm:px-6">
          {[
            ["募集職種", "パーソナルトレーナー／ピラティスインストラクター"],
            ["勤務店舗", "新宿店・桜木町店・上野店"],
            ["インセンティブ", "あり（対象・計算方法は個別にご案内）"],
            ["応募条件", "運動が好きな方、人と接することが好きな方。未経験歓迎・トレーニング経験者・競技経験者歓迎。"],
            ["研修", "定期的な研修、技術指導。詳細は面談時にご案内。"],
          ].map(([label, value]) => <div key={label} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-3 py-4 text-sm sm:grid-cols-[9rem_minmax(0,1fr)]"><dt className="font-bold text-neutral-900">{label}</dt><dd className="leading-relaxed text-neutral-700">{value}</dd></div>)}
        </dl>
      </section>

      <section id="stores" className="bg-white px-5 py-10 sm:px-8">
        <Heading eyebrow="LOCATION">募集店舗</Heading>
        <div className="mx-auto mt-6 grid max-w-2xl gap-3 sm:grid-cols-3">
          {STORES.map(name => <div key={name} className="rounded-xl border border-neutral-200 bg-[#f8faf9] p-4">
            <MapPin className="h-5 w-5 text-[#0f766e]" aria-hidden="true" />
            <h3 className="mt-2 font-bold text-neutral-900">{name}</h3>
            <p className="mt-1 text-xs leading-relaxed text-neutral-600">トレーナー・ピラティスインストラクター</p>
          </div>)}
        </div>
      </section>

      <section id="work" className="bg-[#eef3f4] px-5 py-10 sm:px-8 sm:py-12">
        <Heading eyebrow="WORK STYLE">お客様の「続けられる」を支える仕事</Heading>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-neutral-700 sm:text-base">Abodyは完全個室・毎回マンツーマンの30分受け放題パーソナルジム。運動初心者のお客様にも、トレーニングやストレッチを通じて運動を続ける楽しさを届けています。</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <article className="overflow-hidden rounded-2xl bg-white">
            <div className="relative aspect-video"><Image src="/recruit-1.png" alt="トレーニングを指導するスタッフ" fill className="object-cover" sizes="(max-width: 640px) 100vw, 460px" /></div>
            <div className="p-4"><h3 className="font-bold text-neutral-900">トレーニング・ストレッチ指導</h3><p className="mt-1 text-sm text-neutral-600">一人ひとりの目標や身体の状態に合わせたマンツーマン指導。</p></div>
          </article>
          <article className="overflow-hidden rounded-2xl bg-white">
            <div className="relative aspect-video"><Image src="/recruit/photos/gym.webp" alt="Abodyの個室トレーニング設備" fill className="object-cover object-[50%_48%]" sizes="(max-width: 640px) 100vw, 460px" /></div>
            <div className="p-4">
              <h3 className="font-bold text-neutral-900">お客様のサポート・店舗運営</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-700">
                <li>食事アドバイス・会員様へのフォロー</li><li>指導記録・セッション準備</li><li>SNS発信・集客・店舗運営サポート</li><li>ピラティス指導（該当職種）</li>
              </ul>
            </div>
          </article>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-teal-100 bg-white p-4"><h3 className="font-bold text-[#0f766e]">未経験の方へ</h3><p className="mt-1 text-sm text-neutral-700">研修を通じて指導・接客の基礎から成長を目指せます。</p></div>
          <div className="rounded-xl border border-teal-100 bg-white p-4"><h3 className="font-bold text-[#0f766e]">経験者の方へ</h3><p className="mt-1 text-sm text-neutral-700">指導経験や競技経験を活かし、店舗運営・マネジメントへの挑戦も。</p></div>
        </div>
        <div className="mx-auto mt-6 max-w-2xl rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h3 className="font-bold text-neutral-900">勤務の流れ（一例）</h3>
          <ol className="mt-3 grid grid-cols-2 gap-2 text-sm text-neutral-700 sm:grid-cols-4">
            {["出勤・準備", "セッション指導", "休憩・会員様フォロー", "記録・退勤"].map((step, i) => <li key={step} className="rounded-lg bg-[#f0f5f5] p-3"><span className="block text-xs font-bold text-[#0f766e]">{i + 1}</span>{step}</li>)}
          </ol>
        </div>
      </section>

      <section id="team" className="bg-white px-5 py-10 sm:px-8 sm:py-12">
        <Heading eyebrow="OUR TEAM">一緒に働く仲間たち</Heading>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
          {TEAM.map(photo => <figure key={photo.src}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-neutral-100"><Image src={photo.src} alt={photo.alt} fill className={photo.fit} sizes="(max-width: 640px) 50vw, 460px" /></div>
            <figcaption className="mt-1 text-xs text-neutral-600 sm:text-sm">{photo.caption}</figcaption>
          </figure>)}
        </div>
        <h3 className="mt-6 text-center text-lg font-bold text-neutral-900">店舗を越えて、一緒に成長する。</h3>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-neutral-700">Abodyでは定期的な研修に加え、地域のゴミ拾い活動やスタッフ同士の交流も大切にしています。お互いに学び合い、刺激を受けながら成長できる環境を目指しています。</p>
        <RecruitLineLink intent="visit" location="team" className={teal + " mx-auto mt-6 max-w-md"}>LINEで店舗見学を相談する</RecruitLineLink>
      </section>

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
          <p>Abodyは現在、<strong className="text-[#0f6f78]">年間2〜3店舗</strong>のペースで店舗展開を進めています。</p>
          <p>
            今後も<strong className="text-[#0f6f78]">「日本一継続しやすいパーソナルジム」</strong>を目指し、より多くの方にAbodyのサービスを届けられるよう、積極的に店舗を拡大していく予定です。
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


      <section id="faq" className="bg-white px-5 py-10 sm:px-8">
        <Heading eyebrow="FAQ">よくある質問</Heading>
        <div className="mx-auto mt-6 max-w-2xl divide-y divide-neutral-200 rounded-2xl border border-neutral-200">
          {FAQS.map(item => <details key={item.q} className="group px-4 py-4 sm:px-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-neutral-900 [&::-webkit-details-marker]:hidden"><span>{item.q}</span><ChevronDown className="h-5 w-5 shrink-0 text-[#0f766e] transition-transform group-open:rotate-180" aria-hidden="true" /></summary>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">{item.a}</p>
          </details>)}
        </div>
      </section>

      <section id="entry" className="scroll-mt-4 bg-[#12343c] px-5 py-10 text-white sm:px-8 sm:py-12">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-2xl font-bold text-white">まずは気軽にお話ししませんか？</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/90">求人専用LINEから、面接・店舗見学・働き方の相談を受け付けています。友だち追加後、希望する内容をメッセージでお伝えください。</p>
          <div className="mt-6 space-y-3">
            <RecruitLineLink intent="interview" location="entry" className={teal + " border border-white/25"}>LINEで面接を希望する</RecruitLineLink>
            <RecruitLineLink intent="visit" location="entry" className="flex min-h-[48px] items-center justify-center rounded-xl border border-white/50 px-4 py-3 text-sm font-bold text-white hover:bg-white/10">LINEで店舗見学を希望する</RecruitLineLink>
            <RecruitLineLink intent="consult" location="entry" className={green}>LINEで働き方を相談する</RecruitLineLink>
          </div>
        </div>
      </section>
      <RecruitStickyBar />
    </main>
  );
}
