import Image from "next/image";
import {
  CAMPAIGN_IMAGE,
  CAMPAIGN_OFFER,
  CAMPAIGN_PERIOD,
  CAMPAIGN_PRICE,
  CAMPAIGN_SUBTITLE,
  CAMPAIGN_TITLE,
  REGULAR_PRICE,
} from "@/lib/campaign";

export function LPCampaign() {
  return (
    <section id="campaign" className="py-12 sm:py-16 bg-abody-teal/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-soft border border-abody-teal/20 grid md:grid-cols-[2fr_3fr]">
          <div className="relative h-48 md:h-auto">
            <Image src={CAMPAIGN_IMAGE} alt="" fill className="object-cover" sizes="(max-width: 767px) 100vw, 440px" />
          </div>
          <div className="p-6 sm:p-8 text-center">
            <p className="inline-block text-sm font-bold text-red-600 bg-red-50 border border-red-200 rounded-full px-3 py-1 mb-3">
              {CAMPAIGN_PERIOD}
            </p>
            <h2 className="text-lg font-bold text-neutral-900 mb-2">{CAMPAIGN_TITLE}</h2>
            <p className="text-sm text-neutral-600 mb-6">{CAMPAIGN_SUBTITLE}</p>
            <p className="font-bold text-xl">{CAMPAIGN_OFFER}</p>
            <p className="text-sm text-neutral-600 mt-2">通常月額 {REGULAR_PRICE}（税込）</p>
            <p className="font-bold text-abody-teal mb-5">
              <span className="text-3xl sm:text-4xl">{CAMPAIGN_PRICE}</span>/月（税込）
            </p>
            <ul className="grid grid-cols-2 gap-2 text-sm font-bold">
              {["通い放題", "完全個室", "月10回保証", "プロテイン提供あり"].map((item) => (
                <li key={item} className="bg-abody-teal/5 rounded-lg p-2">{item}</li>
              ))}
            </ul>
            <p className="text-xs text-neutral-600 mt-3">※恵比寿店はプロテインの提供がありません</p>
            <p className="mt-4 text-sm">LINEで無料体験を予約できます。</p>
          </div>
        </div>
      </div>
    </section>
  );
}
