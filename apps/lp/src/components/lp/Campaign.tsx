"use client";

import Image from "next/image";
import {
  CAMPAIGN_HEADLINE,
  CAMPAIGN_IMAGE,
  CAMPAIGN_IMAGE_ALT,
  CAMPAIGN_PERIOD,
  CAMPAIGN_POINTS,
  CAMPAIGN_PRICE,
  CAMPAIGN_PRICE_UNIT,
  CAMPAIGN_REGULAR_PRICE,
  CAMPAIGN_SUBTITLE,
  CAMPAIGN_TITLE,
} from "@/lib/campaign";

export function LPCampaign() {
  return (
    <section id="campaign" className="py-12 sm:py-16 bg-abody-teal/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-soft border border-abody-teal/20">
          <div className="flex justify-center items-center w-full bg-neutral-100">
            <div className="relative w-full max-w-[720px] aspect-[1024/535] mx-auto">
              <Image
                src={CAMPAIGN_IMAGE}
                alt={CAMPAIGN_IMAGE_ALT}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 720px"
                priority
              />
            </div>
          </div>
          <div className="p-6 sm:p-8 text-center">
            <p className="inline-block text-xs font-bold text-red-600 bg-red-50 border border-red-200 rounded-full px-3 py-1 mb-3">
              {CAMPAIGN_PERIOD}
            </p>
            <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-2 tracking-wide">
              {CAMPAIGN_TITLE}
            </h2>
            <p className="text-sm text-neutral-600 mb-6">{CAMPAIGN_SUBTITLE}</p>

            <div className="text-left max-w-lg mx-auto space-y-5 text-neutral-700 text-sm sm:text-base">
              <p>
                <span className="font-bold text-neutral-900">{CAMPAIGN_HEADLINE}</span>
              </p>
              <p>
                通常月額
                <span className="ml-1 text-neutral-400 line-through">{CAMPAIGN_REGULAR_PRICE}（税込）</span>
                <span className="mx-1 text-abody-teal">▶</span>
                <span className="text-neutral-900 font-bold text-lg sm:text-xl">
                  {CAMPAIGN_PRICE}
                </span>
                <span className="text-sm font-bold text-neutral-700">{CAMPAIGN_PRICE_UNIT}</span>
              </p>

              <ul className="space-y-2 list-none">
                {CAMPAIGN_POINTS.map((point) => (
                  <li key={point}>
                    <span className="font-bold text-abody-teal">{point}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-neutral-500">※恵比寿店はプロテインの提供がありません</p>

              <p className="text-sm text-neutral-600">
                📅 キャンペーン期間：{CAMPAIGN_PERIOD}
              </p>
              <p className="text-sm text-neutral-600">LINEで無料体験を予約できます。</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
