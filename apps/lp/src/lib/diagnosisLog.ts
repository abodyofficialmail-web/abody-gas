import { bmiOf, choiceLabel, type Answers, type Diagnosis } from "./aiDiagnosis";
import { createLpSupabase } from "./supabaseAdmin";

export type DiagnosisLogEvent = "completed" | "line";

export async function saveDiagnosisToGymOs(params: {
  event: DiagnosisLogEvent;
  sessionId: string;
  storeId?: string;
  storeName?: string;
  answers: Answers;
  diagnosis: Diagnosis;
}): Promise<void> {
  const supabase = createLpSupabase();
  if (!supabase) {
    throw new Error("Supabase が未設定です。NEXT_PUBLIC_SUPABASE_URL と SUPABASE_SERVICE_ROLE_KEY を入れてください。");
  }

  const height = params.answers.height ? Number(params.answers.height) : null;
  const weight = params.answers.weight ? Number(params.answers.weight) : null;
  const bmi = bmiOf(params.answers);
  const w = params.diagnosis.weight;
  const lineAt = params.event === "line" ? new Date().toISOString() : null;

  const row = {
    session_id: params.sessionId,
    store_id: params.storeId || null,
    store_name: params.storeName || null,
    goal: choiceLabel("goal", params.answers.goal) || params.answers.goal || null,
    trigger: choiceLabel("trigger", params.answers.trigger) || null,
    timeline: choiceLabel("timeline", params.answers.timeline) || null,
    gender: choiceLabel("gender", params.answers.gender) || null,
    age: choiceLabel("age", params.answers.age) || null,
    height_cm: Number.isFinite(height) ? height : null,
    weight_kg: Number.isFinite(weight) ? weight : null,
    bmi: bmi ? Math.round(bmi * 10) / 10 : null,
    concern: choiceLabel("concern", params.answers.concern) || null,
    habit: choiceLabel("habit", params.answers.habit) || null,
    timezone: choiceLabel("timezone", params.answers.timezone) || null,
    frequency: choiceLabel("frequency", params.answers.frequency) || null,
    demand: choiceLabel("demand", params.answers.demand) || null,
    intensity: choiceLabel("intensity", params.answers.intensity) || null,
    recommended_plan: params.diagnosis.plan,
    weekly: params.diagnosis.weekly,
    month3: params.diagnosis.month3,
    month6: params.diagnosis.month6,
    month3_weight_min: w?.month3.minKg ?? null,
    month3_weight_max: w?.month3.maxKg ?? null,
    month6_weight_min: w?.month6.minKg ?? null,
    month6_weight_max: w?.month6.maxKg ?? null,
    line_consulted_at: lineAt,
    updated_at: new Date().toISOString(),
  };

  const { data: existing, error: existingErr } = await supabase
    .from("lp_ai_diagnoses")
    .select("session_id, line_consulted_at")
    .eq("session_id", params.sessionId)
    .maybeSingle();
  if (existingErr) throw new Error(existingErr.message);

  if (params.event === "line" && existing) {
    const { error } = await supabase
      .from("lp_ai_diagnoses")
      .update({
        store_id: params.storeId || null,
        store_name: params.storeName || null,
        line_consulted_at: lineAt,
        updated_at: new Date().toISOString(),
      })
      .eq("session_id", params.sessionId);
    if (error) throw new Error(error.message);
    return;
  }

  const { error } = await supabase.from("lp_ai_diagnoses").upsert(
    {
      ...row,
      line_consulted_at: existing?.line_consulted_at ?? lineAt,
    },
    { onConflict: "session_id" }
  );
  if (error) throw new Error(error.message);
}
