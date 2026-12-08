import { createClient } from "npm:@supabase/supabase-js@2";

const POLICY_VERSION = "fta-21plus-v1";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function reply(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" },
  });
}

function getSupabaseKeys() {
  const publishableJson = Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
  const secretJson = Deno.env.get("SUPABASE_SECRET_KEYS");
  const publishable = publishableJson
    ? JSON.parse(publishableJson).default
    : Deno.env.get("SUPABASE_ANON_KEY");
  const secret = secretJson
    ? JSON.parse(secretJson).default
    : Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!publishable || !secret) {
    throw new Error("Supabase API keys are not configured.");
  }
  return { publishable, secret };
}

function validDateOnly(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;
}

function isAtLeast21(dob: string, today = new Date()): boolean {
  const [year, month, day] = dob.split("-").map(Number);
  let age = today.getUTCFullYear() - year;
  const monthNow = today.getUTCMonth() + 1;
  const dayNow = today.getUTCDate();
  if (monthNow < month || (monthNow === month && dayNow < day)) age--;
  return age >= 21;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return reply({ error: "POST method required." }, 405);

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    if (!supabaseUrl) throw new Error("Supabase URL is not configured.");

    const authorization = req.headers.get("Authorization");
    if (!authorization?.startsWith("Bearer ")) {
      return reply({ error: "Login required." }, 401);
    }

    const keys = getSupabaseKeys();
    const userJwt = authorization.slice(7);
    const authClient = createClient(supabaseUrl, keys.publishable, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: auth, error: authError } = await authClient.auth.getUser(userJwt);
    if (authError || !auth.user) return reply({ error: "Invalid login session." }, 401);

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return reply({ error: "Invalid request body." }, 400);
    }

    const admin = createClient(supabaseUrl, keys.secret, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const userId = auth.user.id;
    const dob = (body as Record<string, unknown>).dateOfBirth;

    // Status-only request used on every authenticated app session.
    if (dob === undefined || dob === null || dob === "") {
      const { data, error } = await admin
        .from("age_eligibility")
        .select("is_eligible, policy_version, assessed_at")
        .eq("user_id", userId)
        .maybeSingle();
      if (error) throw error;
      const currentPolicyEligible =
        data?.is_eligible === true && data?.policy_version === POLICY_VERSION;
      return reply({
        eligible: currentPolicyEligible,
        requiresAssessment: !currentPolicyEligible,
        policyVersion: data?.policy_version ?? null,
      });
    }

    if (!validDateOnly(dob)) {
      return reply({ error: "Enter a valid date of birth." }, 400);
    }
    if ((body as Record<string, unknown>).consent !== true) {
      return reply({ error: "You must confirm the age declaration to continue." }, 400);
    }

    const eligible = isAtLeast21(dob);
    const now = new Date().toISOString();

    // Only the eligibility result is stored. The submitted DOB is never written.
    const { error: saveError } = await admin
      .from("age_eligibility")
      .upsert({
        user_id: userId,
        is_eligible: eligible,
        assessed_at: now,
        assessment_method: "self_declaration",
        policy_version: POLICY_VERSION,
        consented_at: now,
      }, { onConflict: "user_id" });
    if (saveError) throw saveError;

    if (!eligible) {
      return reply({
        eligible: false,
        error: "Forex Trading Academy is restricted to users aged 21 or older.",
      }, 403);
    }

    return reply({
      eligible: true,
      requiresAssessment: false,
      policyVersion: POLICY_VERSION,
    });
  } catch (error) {
    console.error("verify-age failure:", error);
    return reply({
      error: error instanceof Error ? error.message : "Age assessment failed.",
    }, 500);
  }
});
