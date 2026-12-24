import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { CAMPAIGN_STORES } from "@/lib/campaign";
import { buildDiagnosis, type Answers } from "@/lib/aiDiagnosis";
import { saveDiagnosisToGymOs } from "@/lib/diagnosisLog";
import { getErrorMessage, toJapaneseError } from "@/lib/errorMessages";

const answersSchema = z.object({
  goal: z.string().max(40).optional(),
  trigger: z.string().max(40).optional(),
  timeline: z.string().max(40).optional(),
  gender: z.string().max(40).optional(),
  age: z.string().max(40).optional(),
  height: z.string().max(10).optional(),
  weight: z.string().max(10).optional(),
  concern: z.string().max(40).optional(),
  habit: z.string().max(40).optional(),
  timezone: z.string().max(40).optional(),
  frequency: z.string().max(40).optional(),
  demand: z.string().max(40).optional(),
  intensity: z.string().max(40).optional(),
});

const bodySchema = z.object({
  event: z.enum(["completed", "line"]),
  sessionId: z.string().min(8).max(80),
  storeId: z.string().max(40).optional(),
  answers: answersSchema,
});

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "入力が正しくありません。" }, { status: 400 });
    }

    const { event, sessionId, storeId, answers } = parsed.data;
    const store = CAMPAIGN_STORES.find((s) => s.id === storeId);
    const diagnosis = buildDiagnosis(answers as Answers);

    await saveDiagnosisToGymOs({
      event,
      sessionId,
      storeId,
      storeName: store?.name,
      answers: answers as Answers,
      diagnosis,
    });

    return NextResponse.json({ ok: true });
  } catch (error: unknown) {
    const msg = toJapaneseError(getErrorMessage(error)) || "診断結果の保存に失敗しました。";
    console.error("ai-diagnosis save failed:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
