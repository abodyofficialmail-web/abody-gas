"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { LINE_URL_RECRUIT } from "@/lib/constants";

type Intent = "interview" | "visit" | "consult";
type Location = "hero" | "team" | "entry" | "sticky";

function trackRecruitClick(intent: Intent, location: Location) {
  // A click is not a LINE friend add, application, or completed lead.
  const tracker = window as Window & {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  };
  try {
    const params = new URLSearchParams(window.location.search);
    const event = {
      intent,
      placement: location,
      utm_source: params.get("utm_source") || "",
      utm_medium: params.get("utm_medium") || "",
      utm_campaign: params.get("utm_campaign") || "",
      utm_content: params.get("utm_content") || "",
    };
    // Use existing, configured tags only. No new tracking IDs or Lead conversions.
    tracker.gtag?.("event", "recruit_line_click", event);
    tracker.fbq?.("trackCustom", "RecruitLineClick", event);
  } catch {
    // Analytics failure must never prevent navigation.
  }
}

export function RecruitLineLink({ intent, location, className, children }: {
  intent: Intent; location: Location; className: string; children: ReactNode;
}) {
  return <a href={LINE_URL_RECRUIT} target="_blank" rel="noopener noreferrer" className={className} onClick={() => trackRecruitClick(intent, location)}>{children}</a>;
}

export function RecruitStickyBar() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  // Portal avoids the shared page panel's backdrop-filter/overflow clipping.
  if (!mounted) return null;
  return createPortal(
    <nav aria-label="求人のお問い合わせ" className="fixed inset-x-0 bottom-0 z-[110] border-t border-neutral-200 bg-white px-3 pt-2 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] sm:hidden" style={{ paddingBottom: "calc(8px + env(safe-area-inset-bottom, 0px))" }}>
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <a href="#entry" className="flex min-h-[48px] items-center justify-center rounded-lg border border-[#0f6f78] px-2 py-2 text-center text-sm font-bold text-[#0f6f78]">面接・店舗見学</a>
        <RecruitLineLink intent="consult" location="sticky" className="flex min-h-[48px] items-center justify-center rounded-lg bg-[#087c46] px-2 py-2 text-center text-sm font-bold text-white">LINEで気軽に相談</RecruitLineLink>
      </div>
    </nav>, document.body
  );
}
