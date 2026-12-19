export const CAMPAIGN_IMAGE = "/features/training.png";
export const CAMPAIGN_TITLE = "12月キャンペーン";
export const CAMPAIGN_SUBTITLE = "今年最後のボディメイク応援キャンペーン";
export const CAMPAIGN_PERIOD = "12月限定";
export const REGULAR_PRICE = "30,800円";
export const CAMPAIGN_PRICE = "15,400円";
export const CAMPAIGN_OFFER = "最初の2ヶ月 半額";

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
  `【${CAMPAIGN_TITLE}】${CAMPAIGN_OFFER} ${CAMPAIGN_PRICE}/月（税込）`;
