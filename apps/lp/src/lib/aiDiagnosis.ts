export type Answers = {
  goal?: string;
  trigger?: string;
  timeline?: string;
  gender?: string;
  age?: string;
  height?: string;
  weight?: string;
  concern?: string;
  habit?: string;
  timezone?: string;
  frequency?: string;
  demand?: string;
  intensity?: string;
};

export type ChoiceQuestion = {
  key: keyof Answers;
  title: string;
  type: "choice";
  options: { id: string; label: string }[];
};

export type BodyQuestion = {
  key: "body";
  title: string;
  type: "body";
};

export type Question = ChoiceQuestion | BodyQuestion;

export const QUESTIONS: Question[] = [
  {
    key: "goal",
    title: "いまいちばん叶えたいことは？",
    type: "choice",
    options: [
      { id: "muscle", label: "筋肉をつけて大きくしたい" },
      { id: "flex", label: "柔らかく動ける体にしたい" },
      { id: "posture", label: "姿勢や体幹を整えたい" },
      { id: "diet", label: "無理なく減量したい" },
    ],
  },
  {
    key: "trigger",
    title: "ボディメイクしたいきっかけは？",
    type: "choice",
    options: [
      { id: "look", label: "見た目を変えたい / 写真や服装を気にしている" },
      { id: "health", label: "健康診断や体調がきっかけ" },
      { id: "event", label: "結婚式・旅行など期限がある" },
      { id: "habit", label: "運動を習慣にしたい" },
      { id: "restart", label: "以前やっていて、また始めたい" },
    ],
  },
  {
    key: "timeline",
    title: "どのくらいの期間で変わりたい？",
    type: "choice",
    options: [
      { id: "3m", label: "3ヶ月以内に変化を感じたい" },
      { id: "6m", label: "半年かけてしっかり変えたい" },
      { id: "year", label: "1年かけて無理なく続けたい" },
      { id: "asap", label: "できるだけ早く" },
    ],
  },
  {
    key: "gender",
    title: "性別を教えてください",
    type: "choice",
    options: [
      { id: "male", label: "男性" },
      { id: "female", label: "女性" },
      { id: "other", label: "回答しない / その他" },
    ],
  },
  {
    key: "age",
    title: "年代を教えてください",
    type: "choice",
    options: [
      { id: "20", label: "20代" },
      { id: "30", label: "30代" },
      { id: "40", label: "40代" },
      { id: "50", label: "50代以上" },
    ],
  },
  {
    key: "body",
    title: "身長と体重を教えてください",
    type: "body",
  },
  {
    key: "concern",
    title: "特に気になるのは？",
    type: "choice",
    options: [
      { id: "belly", label: "お腹まわり" },
      { id: "upper", label: "二の腕・背中" },
      { id: "lower", label: "脚・ヒップ" },
      { id: "neck", label: "姿勢・肩こり" },
      { id: "all", label: "全身" },
    ],
  },
  {
    key: "habit",
    title: "今の運動習慣は？",
    type: "choice",
    options: [
      { id: "none", label: "ほとんどしていない" },
      { id: "light", label: "週1〜2回" },
      { id: "often", label: "週3回以上" },
    ],
  },
  {
    key: "timezone",
    title: "どの時間帯に通えそう？",
    type: "choice",
    options: [
      { id: "morning", label: "朝（開店〜12時）" },
      { id: "day", label: "日中（12〜17時）" },
      { id: "night", label: "夜（17時〜閉店）" },
      { id: "flex", label: "週によって変わる" },
    ],
  },
  {
    key: "frequency",
    title: "週に通えそうな目安は？",
    type: "choice",
    options: [
      { id: "1", label: "週1回くらい" },
      { id: "2", label: "週2回" },
      { id: "3", label: "週3回以上" },
    ],
  },
  {
    key: "demand",
    title: "パーソナルにいちばん求めることは？",
    type: "choice",
    options: [
      { id: "form", label: "正しいやり方を教えてほしい" },
      { id: "plan", label: "目標までのメニューを組んでほしい" },
      { id: "motivate", label: "一緒に追い込んでほしい / 継続の伴走" },
      { id: "care", label: "体の不調に合わせて調整してほしい" },
    ],
  },
  {
    key: "intensity",
    title: "希望の強度感は？",
    type: "choice",
    options: [
      { id: "hard", label: "しっかり追い込みたい" },
      { id: "mid", label: "きつすぎず、続けられる強さ" },
      { id: "easy", label: "まずは軽めから慣らしたい" },
    ],
  },
];

export type MemberCase = {
  name: string;
  habit: string;
  result: string;
  goals: string[];
  genders: string[];
};

export const MEMBER_CASES: MemberCase[] = [
  {
    name: "Tさん（男性）",
    habit: "受け放題で週3回、毎回マンツーマン",
    result: "フォームが安定し、ベンチプレスが約+20kg。見た目の厚みも出てきた。",
    goals: ["muscle"],
    genders: ["male", "other"],
  },
  {
    name: "Oさん（通い始めて6ヶ月）",
    habit: "1回30分を週3回以上。仕事の前後に通う",
    result: "6ヶ月で筋肉のつきを実感。短時間でも習慣が続き、モチベーションが維持できている。",
    goals: ["muscle", "flex"],
    genders: ["male", "female", "other"],
  },
  {
    name: "Rさん（女性）",
    habit: "個室で毎回マンツーマン。受け放題で回数を多めに",
    result: "入会1ヶ月で変化を実感。周りの目を気にせず続けられたのが大きい。",
    goals: ["diet", "posture", "flex"],
    genders: ["female", "other"],
  },
  {
    name: "Yさん",
    habit: "楽しく、でもしっかり追い込む通い方",
    result: "他のジムでは続かなかったが、今も継続中。効果を感じながら習慣になっている。",
    goals: ["diet", "muscle", "habit"],
    genders: ["male", "female", "other"],
  },
];

export type WeightBand = {
  minKg: number;
  maxKg: number;
  changeMin: number;
  changeMax: number;
};

export type WeightOutlook = {
  currentKg: number;
  kind: "lose" | "gain" | "recomp";
  month3: WeightBand;
  month6: WeightBand;
};

export type Diagnosis = {
  headline: string;
  plan: string;
  body: string[];
  weekly: string;
  month3: string;
  month6: string;
  weight: WeightOutlook | null;
  bmi: number | null;
  cases: MemberCase[];
};

function round1(n: number) {
  return Math.round(n * 10) / 10;
}

export function formatWeightChangeLabel(kind: WeightOutlook["kind"], changeMin: number, changeMax: number) {
  if (kind === "gain") return `+${changeMin}〜${changeMax}kg`;
  return `${changeMin}〜${changeMax}kg減`;
}

export function formatWeightLine(currentKg: number, band: WeightBand, kind: WeightOutlook["kind"]) {
  return `いま ${currentKg}kg → ${band.minKg}〜${band.maxKg}kg（${formatWeightChangeLabel(kind, band.changeMin, band.changeMax)}）`;
}

export function weightOutlookOf(answers: Answers, slow: boolean): WeightOutlook | null {
  const currentKg = Number(answers.weight);
  if (!currentKg || currentKg < 30 || currentKg > 250) return null;
  const heightCm = Number(answers.height);
  const h = heightCm >= 100 && heightCm <= 230 ? heightCm : null;
  const floor = h ? round1(18.5 * (h / 100) ** 2) : 40;
  const bmi = bmiOf(answers);
  const goal = answers.goal;

  let kind: WeightOutlook["kind"] = "lose";
  let m3: [number, number] = [2, 4];
  let m6: [number, number] = [4, 8];

  if (goal === "muscle") {
    kind = "gain";
    m3 = slow ? [0.5, 1.5] : [1, 2];
    m6 = slow ? [1.5, 3] : [2, 4];
  } else if (goal === "diet") {
    kind = "lose";
    m3 = slow ? [1.5, 3] : [2, 4];
    m6 = slow ? [3, 6] : [4, 8];
    if (bmi && bmi < 18.5) {
      kind = "recomp";
      m3 = [0, 0.5];
      m6 = [0, 1];
    }
  } else if (bmi && bmi >= 25) {
    kind = "lose";
    m3 = [1, 2.5];
    m6 = [2, 4];
  } else {
    kind = "recomp";
    m3 = [0.5, 1.5];
    m6 = [1, 2.5];
  }

  const band = (changeMin: number, changeMax: number): WeightBand => {
    if (kind === "gain") {
      return {
        minKg: round1(currentKg + changeMin),
        maxKg: round1(currentKg + changeMax),
        changeMin,
        changeMax,
      };
    }
    const low = Math.max(floor, round1(currentKg - changeMax));
    const high = Math.max(floor, round1(currentKg - changeMin));
    return {
      minKg: Math.min(low, high),
      maxKg: Math.max(low, high),
      changeMin: round1(currentKg - Math.max(low, high)),
      changeMax: round1(currentKg - Math.min(low, high)),
    };
  };

  return { currentKg: round1(currentKg), kind, month3: band(m3[0], m3[1]), month6: band(m6[0], m6[1]) };
}

export function bmiOf(answers: Answers): number | null {
  const h = Number(answers.height);
  const w = Number(answers.weight);
  if (!h || !w || h < 100 || h > 230 || w < 30 || w > 250) return null;
  return w / (h / 100) ** 2;
}

export function buildDiagnosis(answers: Answers): Diagnosis {
  const goal = answers.goal;
  const habit = answers.habit;
  const frequency = answers.frequency;
  const intensity = answers.intensity;
  const demand = answers.demand;
  const timezone = answers.timezone;
  const timeline = answers.timeline;
  const gender = answers.gender;
  const bmi = bmiOf(answers);
  const freqN = frequency === "3" ? 3 : frequency === "1" ? 1 : 2;

  let headline = "あなたに合うのは、パーソナルを軸にした受け放題です。";
  let plan = "パーソナルトレーニングメイン受け放題";
  const body: string[] = [];

  if (goal === "muscle") {
    headline = "筋力アップを最短で進めるなら、トレーニング中心が合いそうです。";
    plan = "パーソナルトレーニングメイン受け放題";
    body.push("毎回マンツーマンで、今の体力に合わせたオリジナルメニューを組むのが近道です。");
  } else if (goal === "flex") {
    headline = "筋力だけでなく、動ける体まで作る組み合わせが合いそうです。";
    plan = "パーソナルトレーニングとパーソナルストレッチで受け放題";
    body.push("週のメインはトレーニング、調子が悪い日はストレッチ。同じ料金内で切り替えられます。");
  } else if (goal === "posture") {
    headline = "体幹と姿勢を整えながら、鍛える進め方が合いそうです。";
    plan = "パーソナルトレーニングとピラティスで受け放題";
    body.push("筋トレだけで終わらせず、ピラティスで体幹を入れると、見た目も日常の動きも変わりやすくなります。");
  } else {
    headline = "無理なく減量して戻しにくくするなら、トレーニングと食事の両輪が合いそうです。";
    plan = "トレーニングと食事パーソナルで受け放題";
    body.push("通う習慣を先につくり、食事は「続けられる食べ方」から整えるとリバウンドしにくいです。");
  }

  if (answers.trigger === "event") {
    body.push("期限があるので、最初の4週間で通うリズムを確定させるのがポイントです。");
  }
  if (demand === "care") {
    body.push("不調に合わせてメニューを変える前提なので、ストレッチやピラティスも同じ枠で使います。");
  }
  if (demand === "form") {
    body.push("最初の1ヶ月は重量よりフォーム優先。ここが後の伸びを決めます。");
  }
  if (intensity === "easy" || habit === "none") {
    body.push("最初は軽めから入り、通えた週を褒める設計にします。きつさは体験で調整できます。");
  }
  if (intensity === "hard") {
    body.push("追い込みたい意向は活かしつつ、回復日をストレッチにすると週あたりの質が上がります。");
  }
  if (timezone === "night") {
    body.push("夜の通いが現実的なので、仕事終わり30分で完結するメニューが向いています。");
  }
  if (timezone === "morning") {
    body.push("朝型なら、短時間で覚醒も兼ねたトレーニングが続きやすいです。");
  }
  if (answers.age === "40" || answers.age === "50") {
    body.push("関節への負担を抑えた種目選択もできるので、強度は「効いているが翌日に残しすぎない」が目安です。");
  }
  if (bmi && bmi >= 25 && goal === "diet") {
    body.push("今の体型からは、食事と通いをセットにすると見た目の変化が出やすい段階です。");
  }
  if (bmi && bmi < 18.5 && goal === "muscle") {
    body.push("まずは体重を落とさず、食事量とトレーニング回数で厚みをつける方針が合いそうです。");
  }

  let weekly = "まずは週2回。通えた週は3回に伸ばす。";
  if (freqN === 1) weekly = "最初は週1回で習慣化。慣れたら週2回へ。";
  if (freqN === 3) weekly = "週3回を基本に、うち1回は整える日にする。";
  if (goal === "flex") weekly = "週2回トレーニング＋週1回ストレッチが目安です。";
  if (goal === "posture") weekly = "週2回トレーニング＋週1回ピラティスが目安です。";

  const slow = habit === "none" || freqN === 1 || intensity === "easy";
  const fast = freqN === 3 && habit !== "none" && timeline !== "year";
  const weight = weightOutlookOf(answers, slow);

  let month3 = "";
  let month6 = "";
  if (goal === "diet") {
    month3 = slow
      ? "服のフィット感が変わり始める。むくみや姿勢の変化を先に感じやすい時期です。"
      : "体脂肪が落ち始め、お腹まわりのサイズ感が変わる。週2回以上＋食事を整えた場合のイメージです。";
    month6 = slow
      ? "見た目の変化が周囲にも伝わりやすい。食べ方の習慣が残ることが半年後の本体です。"
      : "見た目がはっきり変わる。リバウンドしにくい食べ方が定着している状態を目指します。";
  } else if (goal === "muscle") {
    month3 = slow
      ? "フォームが安定し、扱える重量が伸び始める。見た目の変化はまだ控えめでも「できなかった種目ができる」が増える時期です。"
      : "神経系が適応し、重量が伸びやすい。鏡での変化はまだ小さくても、肩・背中のハリを感じ始めます。";
    month6 = "胸・肩・背中の厚みが出やすい時期。会員のTさんのようにベンチが+20kg伸びた例もあります。見た目の変化を写真で比較しやすいです。";
  } else if (goal === "flex") {
    month3 = "可動域が広がり、朝の動きやすさや痛みの軽減を感じやすい。トレーニングのフォームも安定します。";
    month6 = "柔らかさと筋力の両方が底上げされ、引き締まって見える。週2トレ＋週1ストレッチを続けた場合のイメージです。";
  } else {
    month3 = "肩こりや猫背の自覚が軽くなり、写真の立ち姿が変わり始める。体幹を使う感覚がつかめる時期です。";
    month6 = "日常の姿勢が楽になり、ウエストや背中のラインも整いやすい。ピラティスを週1入れた場合のイメージです。";
  }
  if (fast && goal === "diet") {
    month3 = "変化を早めに感じやすいペースです。" + month3;
  }
  if (weight) {
    month3 = `${formatWeightLine(weight.currentKg, weight.month3, weight.kind)}。${month3}`;
    month6 = `${formatWeightLine(weight.currentKg, weight.month6, weight.kind)}。${month6}`;
  }

  const cases = MEMBER_CASES.filter((c) => {
    const goalOk = !goal || c.goals.includes(goal) || c.goals.includes("habit");
    const genderOk = !gender || c.genders.includes(gender);
    return goalOk && genderOk;
  }).slice(0, 2);
  const picked = cases.length > 0 ? cases : MEMBER_CASES.slice(0, 2);

  return { headline, plan, body, weekly, month3, month6, weight, bmi, cases: picked };
}

export function choiceLabel(key: keyof Answers, id?: string) {
  const q = QUESTIONS.find((item) => item.type === "choice" && item.key === key) as ChoiceQuestion | undefined;
  return q?.options.find((o) => o.id === id)?.label ?? "";
}

export function diagnosisText(d: Diagnosis, answers: Answers): string {
  return [
    "【Abody AIボディメイク診断】",
    d.headline,
    `おすすめ：${d.plan}`,
    "通い方：30分受け放題 / 月60分4回＋30分2回 どちらでもOK",
    "（60分受け放題プランもある）",
    `進め方：${d.weekly}`,
    d.weight ? `いまの体重：${d.weight.currentKg}kg` : "",
    "",
    "3ヶ月後の見込み",
    d.month3,
    "",
    "半年後の見込み",
    d.month6,
    "",
    "近い会員様の例",
    ...d.cases.flatMap((c) => [`・${c.name}`, `  通い方：${c.habit}`, `  結果：${c.result}`]),
    "",
    ...d.body,
    "",
    "回答",
    `目的：${choiceLabel("goal", answers.goal)}`,
    `きっかけ：${choiceLabel("trigger", answers.trigger)}`,
    `期間：${choiceLabel("timeline", answers.timeline)}`,
    `性別：${choiceLabel("gender", answers.gender)}`,
    `年代：${choiceLabel("age", answers.age)}`,
    `身長：${answers.height ?? ""}cm`,
    `体重：${answers.weight ?? ""}kg`,
    `気になる部位：${choiceLabel("concern", answers.concern)}`,
    `運動習慣：${choiceLabel("habit", answers.habit)}`,
    `時間帯：${choiceLabel("timezone", answers.timezone)}`,
    `頻度：${choiceLabel("frequency", answers.frequency)}`,
    `パーソナルに求めること：${choiceLabel("demand", answers.demand)}`,
    `強度：${choiceLabel("intensity", answers.intensity)}`,
    "",
    "この内容をもとに相談したいです。体験の日程を調整してください。",
  ].join("\n");
}
