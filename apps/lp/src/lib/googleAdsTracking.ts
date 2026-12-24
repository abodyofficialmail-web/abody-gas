/** localStorage キー: Google広告経由の訪問者フラグ */
export const GOOGLE_ADS_VISITOR_KEY = "google_ads_visitor";

/** Previewモード用 localStorage キー（?gtag_preview=1 で有効化） */
export const GTAG_PREVIEW_KEY = "gtag_preview";

/** 新宿店_公式LINE追加 */
export const SHINJUKU_LINE_CONVERSION_SEND_TO =
  "AW-17030988109/6p08CJylob0cEM2Cgbk_";
export const SHINJUKU_STORE_ID = "shinjuku";

/** 桜木町店_公式LINE追加 */
export const SAKURAGICHO_LINE_CONVERSION_SEND_TO =
  "AW-17030988109/QxeECNPHwYkcEM2Cgbk_";
export const SAKURAGICHO_STORE_ID = "sakuragicho";

/** 福岡店_公式LINE追加 */
export const FUKUOKA_LINE_CONVERSION_SEND_TO =
  "AW-17030988109/bMBkCP-pvbcdEM2Cgbk_";
export const FUKUOKA_STORE_ID = "fukuoka";

const LINE_NAVIGATION_DELAY_MS = 300;
const LOG_PREFIX = "[ABODY GTAG Preview]";

type GtagFn = (...args: unknown[]) => void;

/** Tag Assistant 確認用 Preview モード（?gtag_preview=1 または開発環境） */
export function isGtagPreviewMode(): boolean {
  if (typeof window === "undefined") return false;

  const params = new URLSearchParams(window.location.search);
  if (params.get("gtag_preview") === "1") {
    localStorage.setItem(GTAG_PREVIEW_KEY, "true");
    return true;
  }

  if (process.env.NODE_ENV === "development") return true;

  return localStorage.getItem(GTAG_PREVIEW_KEY) === "true";
}

function gtagLog(message: string, data?: Record<string, unknown>): void {
  if (!isGtagPreviewMode()) return;
  if (data) {
    console.log(`${LOG_PREFIX} ${message}`, data);
    return;
  }
  console.log(`${LOG_PREFIX} ${message}`);
}

/** URLパラメータに gclid / wbraid / gbraid がある場合のみフラグを保存 */
export function markGoogleAdsVisitorFromUrl(): void {
  if (typeof window === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const gclid = params.get("gclid");
  const wbraid = params.get("wbraid");
  const gbraid = params.get("gbraid");

  gtagLog("markGoogleAdsVisitorFromUrl: URL params checked", {
    gclid,
    wbraid,
    gbraid,
    preview: isGtagPreviewMode(),
  });

  if (gclid || wbraid || gbraid) {
    localStorage.setItem(GOOGLE_ADS_VISITOR_KEY, "true");
    gtagLog("google_ads_visitor = true（Google広告経由として記録）", {
      matched: { gclid: !!gclid, wbraid: !!wbraid, gbraid: !!gbraid },
    });
    return;
  }

  gtagLog("google_ads_visitor は未設定（gclid / wbraid / gbraid なし）");
}

export function isGoogleAdsVisitor(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(GOOGLE_ADS_VISITOR_KEY) === "true";
}

let shinjukuConversionSent = false;

/** 新宿店LINEへ遷移。クリック時にコンバージョンを1回だけ送り、遷移は止めない */
export function navigateToShinjukuLine(lineUrl: string): void {
  let navigated = false;
  const go = () => {
    if (navigated) return;
    navigated = true;
    gtagLog("LINEへ遷移", { lineUrl, storeId: SHINJUKU_STORE_ID });
    window.location.href = lineUrl;
  };

  gtagLog("新宿店LINE CTA クリック", {
    lineUrl,
    conversion: SHINJUKU_LINE_CONVERSION_SEND_TO,
    alreadySent: shinjukuConversionSent,
  });

  if (shinjukuConversionSent) {
    go();
    return;
  }

  const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
  if (typeof gtag !== "function") {
    gtagLog("コンバージョン送信失敗: gtag が未定義", { gtagType: typeof gtag });
    go();
    return;
  }

  shinjukuConversionSent = true;
  gtagLog("コンバージョン送信: 新宿店_公式LINE追加", {
    send_to: SHINJUKU_LINE_CONVERSION_SEND_TO,
    event: "conversion",
  });
  gtag("event", "conversion", {
    send_to: SHINJUKU_LINE_CONVERSION_SEND_TO,
    event_callback: go,
  });
  setTimeout(go, LINE_NAVIGATION_DELAY_MS);
}

/** 新宿店・桜木町店以外のLINEへ遷移（コンバージョン計測なし） */
export function navigateToLine(lineUrl: string): void {
  gtagLog("コンバージョン対象外のLINE CTA クリック", { lineUrl });
  window.location.href = lineUrl;
}

let sakuragichoConversionSent = false;

/** 桜木町店LINEへ遷移。クリック時にコンバージョンを1回だけ送り、遷移は止めない */
export function navigateToSakuragichoLine(lineUrl: string): void {
  let navigated = false;
  const go = () => {
    if (navigated) return;
    navigated = true;
    gtagLog("LINEへ遷移", { lineUrl, storeId: SAKURAGICHO_STORE_ID });
    window.location.href = lineUrl;
  };

  gtagLog("桜木町店LINE CTA クリック", {
    lineUrl,
    conversion: SAKURAGICHO_LINE_CONVERSION_SEND_TO,
    alreadySent: sakuragichoConversionSent,
  });

  if (sakuragichoConversionSent) {
    go();
    return;
  }

  const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
  if (typeof gtag !== "function") {
    gtagLog("コンバージョン送信失敗: gtag が未定義", { gtagType: typeof gtag });
    go();
    return;
  }

  sakuragichoConversionSent = true;
  gtagLog("コンバージョン送信: 桜木町店_公式LINE追加", {
    send_to: SAKURAGICHO_LINE_CONVERSION_SEND_TO,
    event: "conversion",
    value: 1.0,
    currency: "JPY",
  });
  gtag("event", "conversion", {
    send_to: SAKURAGICHO_LINE_CONVERSION_SEND_TO,
    value: 1.0,
    currency: "JPY",
    event_callback: go,
  });
  setTimeout(go, LINE_NAVIGATION_DELAY_MS);
}

let fukuokaConversionSent = false;

/** 福岡店LINEへ遷移。クリック時にコンバージョンを1回だけ送り、遷移は止めない */
export function navigateToFukuokaLine(lineUrl: string): void {
  let navigated = false;
  const go = () => {
    if (navigated) return;
    navigated = true;
    gtagLog("LINEへ遷移", { lineUrl, storeId: FUKUOKA_STORE_ID });
    window.location.href = lineUrl;
  };

  gtagLog("福岡店LINE CTA クリック", {
    lineUrl,
    conversion: FUKUOKA_LINE_CONVERSION_SEND_TO,
    alreadySent: fukuokaConversionSent,
  });

  if (fukuokaConversionSent) {
    go();
    return;
  }

  const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
  if (typeof gtag !== "function") {
    gtagLog("コンバージョン送信失敗: gtag が未定義", { gtagType: typeof gtag });
    go();
    return;
  }

  fukuokaConversionSent = true;
  gtagLog("コンバージョン送信: 福岡店_公式LINE追加", {
    send_to: FUKUOKA_LINE_CONVERSION_SEND_TO,
    event: "conversion",
  });
  gtag("event", "conversion", {
    send_to: FUKUOKA_LINE_CONVERSION_SEND_TO,
    event_callback: go,
  });
  setTimeout(go, LINE_NAVIGATION_DELAY_MS);
}

/** 店舗IDに応じてLINE遷移（新宿店・桜木町店・福岡店のみ各コンバージョン） */
export function navigateToStoreLine(storeId: string, lineUrl: string): void {
  gtagLog("店舗LINE CTA クリック", { storeId, lineUrl });
  if (storeId === SHINJUKU_STORE_ID) {
    navigateToShinjukuLine(lineUrl);
    return;
  }
  if (storeId === SAKURAGICHO_STORE_ID) {
    navigateToSakuragichoLine(lineUrl);
    return;
  }
  if (storeId === FUKUOKA_STORE_ID) {
    navigateToFukuokaLine(lineUrl);
    return;
  }
  navigateToLine(lineUrl);
}
