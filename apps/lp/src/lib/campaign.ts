/** 11月キャンペーン（LP共通） */
export const CAMPAIGN_IMAGE = "/campaign.jpg";
export const CAMPAIGN_IMAGE_ALT =
  "Abody 11月限定 今年最後のボディメイク応援キャンペーン 最初の2ヶ月半額 通常月額30,800円が15,400円/月（税込） 11月6日から11月23日まで";

export const CAMPAIGN_TITLE = "11月キャンペーン";
export const CAMPAIGN_SUBTITLE = "今年最後のボディメイク応援キャンペーン";
export const CAMPAIGN_PERIOD = "11/6（金）〜11/23（月・祝）";
export const CAMPAIGN_HEADLINE = "最初の2ヶ月 半額";
export const CAMPAIGN_REGULAR_PRICE = "30,800円";
export const CAMPAIGN_PRICE = "15,400円";
export const CAMPAIGN_PRICE_UNIT = "/月（税込）";
export const CAMPAIGN_POINTS = ["通い放題", "完全個室", "月10回保証", "プロテイン提供あり"] as const;

export const CAMPAIGN_STORES = [
  {
    id: "ebisu",
    name: "恵比寿店",
    buttonClass:
      "bg-blue-600 hover:bg-blue-700 text-white focus-visible:ring-blue-500",
  },
  {
    id: "ueno",
    name: "上野店",
    buttonClass:
      "bg-green-600 hover:bg-green-700 text-white focus-visible:ring-green-500",
  },
  {
    id: "sakuragicho",
    name: "桜木町店",
    buttonClass:
      "bg-amber-500 hover:bg-amber-600 text-neutral-900 focus-visible:ring-amber-400",
  },
  {
    id: "shinjuku",
    name: "新宿店",
    buttonClass:
      "bg-purple-600 hover:bg-purple-700 text-white focus-visible:ring-purple-500",
  },
  {
    id: "fukuoka",
    name: "福岡店",
    buttonClass:
      "bg-rose-500 hover:bg-rose-600 text-white focus-visible:ring-rose-400",
  },
] as const;

export const CAMPAIGN_BAR_TEXT =
  "【11月CP】最初の2ヶ月半額 15,400円/月（税込）｜11/6〜11/23";

export const CAMPAIGN_HIDDEN_PATHS = ["/trainers", "/recruit", "/booking"] as const;

export function hideCampaignOn(pathname: string) {
  return CAMPAIGN_HIDDEN_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );
}
