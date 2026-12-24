"use client";

import { useEffect } from "react";
import {
  isGtagPreviewMode,
  isGoogleAdsVisitor,
  markGoogleAdsVisitorFromUrl,
  FUKUOKA_LINE_CONVERSION_SEND_TO,
  SAKURAGICHO_LINE_CONVERSION_SEND_TO,
  SHINJUKU_LINE_CONVERSION_SEND_TO,
} from "@/lib/googleAdsTracking";

/** LP初回アクセス時に Google広告パラメータを検知して localStorage へ保存 */
export function GoogleAdsVisitorTracker() {
  useEffect(() => {
    markGoogleAdsVisitorFromUrl();

    if (isGtagPreviewMode()) {
      console.log("[ABODY GTAG Preview] Tracker ready", {
        isGoogleAdsVisitor: isGoogleAdsVisitor(),
        shinjukuConversion: SHINJUKU_LINE_CONVERSION_SEND_TO,
        sakuragichoConversion: SAKURAGICHO_LINE_CONVERSION_SEND_TO,
        fukuokaConversion: FUKUOKA_LINE_CONVERSION_SEND_TO,
        hint: "新宿店・桜木町店・福岡店のLINEボタンは、それぞれのコンバージョンだけを送信します",
      });
    }
  }, []);

  return null;
}
