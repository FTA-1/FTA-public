import { createClient } from "npm:@supabase/supabase-js@2";

const PACKAGE = "com.fta.academy";
const GOOGLE_SCOPE = "https://www.googleapis.com/auth/androidpublisher";
const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const GOOGLE_API = "https://androidpublisher.googleapis.com/androidpublisher/v3";

const PRODUCTS: Record<string, { type: "subscription" | "one_time"; tier: string }> = {
  pro_monthly: { type: "subscription", tier: "pro" },
  ultimate_monthly: { type: "subscription", tier: "ultimate" },
  lifetime_pro: { type: "one_time", tier: "lifetime" },
};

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

function base64url(input: Uint8Array | string): string {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function privateKeyBytes(pem: string): Uint8Array {
  const clean = pem
    .replace(/-----BEGIN PRIVATE KEY-----/g, "")
    .replace(/-----END PRIVATE KEY-----/g, "")
    .replace(/\s/g, "");
  const binary = atob(clean);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

async function getGoogleToken(account: { client_email: string; private_key: string }) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64url(JSON.stringify({
    iss: account.client_email,
    scope: GOOGLE_SCOPE,
    aud: GOOGLE_TOKEN_URL,
    iat: now,
    exp: now + 3600,
  }));
  const unsigned = `${header}.${claim}`;
  const key = await crypto.subtle.importKey(
    "pkcs8",
    privateKeyBytes(account.private_key),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    new TextEncoder().encode(unsigned),
  );
  const assertion = `${unsigned}.${base64url(new Uint8Array(signature))}`;
  const result = await fetch(GOOGLE_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  const data = await result.json();
  if (!result.ok || !data.access_token) {
    console.error("Google OAuth failed:", result.status);
    throw new Error("Google authentication failed.");
  }
  return data.access_token as string;
}

async function googleRequest(url: string, token: string, method = "GET") {
  const result = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    ...(method === "POST" ? { body: "{}" } : {}),
  });
  if (!result.ok) {
    const error = await result.text();
    console.error("Google API error:", result.status, error.slice(0, 1000));
    throw new Error(`Google Play verification request failed (${result.status}).`);
  }
  if (method === "POST") return null;
  return await result.json();
}

async function hashToken(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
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
  if (!publishable || !secret) throw new Error("Supabase API keys are not configured.");
  return { publishable, secret };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return reply({ error: "POST method required." }, 405);

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const googleJson = Deno.env.get("GOOGLE_PLAY_SERVICE_ACCOUNT_JSON");
    if (!supabaseUrl || !googleJson) throw new Error("Required server configuration is missing.");

    const authorization = req.headers.get("Authorization");
    if (!authorization?.startsWith("Bearer ")) return reply({ error: "Login required." }, 401);

    const keys = getSupabaseKeys();
    const userJwt = authorization.slice(7);
    const authClient = createClient(supabaseUrl, keys.publishable, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: auth, error: authError } = await authClient.auth.getUser(userJwt);
    if (authError || !auth.user) return reply({ error: "Invalid login session." }, 401);

    const body = await req.json().catch(() => null);
    const purchaseToken = body?.purchaseToken;
    const productId = body?.productId;
    if (
      !body || typeof body !== "object" || Array.isArray(body) ||
      typeof purchaseToken !== "string" || purchaseToken.length < 10 ||
      purchaseToken.length > 4096 || typeof productId !== "string" ||
      !Object.prototype.hasOwnProperty.call(PRODUCTS, productId)
    ) {
      return reply({ error: "Invalid purchase information." }, 400);
    }

    const product = PRODUCTS[productId];
    const userId = auth.user.id;

    // The app's 18+ audience policy is configured in Google Play Console.
    // Purchase entitlement is granted only after the Google Play API confirms the token.
    const admin = createClient(supabaseUrl, keys.secret, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const serviceAccount = JSON.parse(googleJson);
    if (!serviceAccount.client_email || !serviceAccount.private_key) {
      throw new Error("Google service-account key is incomplete.");
    }
    const googleToken = await getGoogleToken(serviceAccount);
    const encodedPackage = encodeURIComponent(PACKAGE);
    const encodedPurchaseToken = encodeURIComponent(purchaseToken);

    let purchaseState = "";
    let expiry: string | null = null;
    let orderId: string | null = null;
    let acknowledgementPending = false;

    if (product.type === "subscription") {
      const url =
        `${GOOGLE_API}/applications/${encodedPackage}` +
        `/purchases/subscriptionsv2/tokens/${encodedPurchaseToken}`;
      const purchase = await googleRequest(url, googleToken);
      const matchingItem = Array.isArray(purchase.lineItems)
        ? purchase.lineItems.find((item: any) => item.productId === productId)
        : null;
      if (!matchingItem) return reply({ error: "Google product ID does not match." }, 400);

      purchaseState = purchase.subscriptionState || "";
      const allowedStates = [
        "SUBSCRIPTION_STATE_ACTIVE",
        "SUBSCRIPTION_STATE_IN_GRACE_PERIOD",
        "SUBSCRIPTION_STATE_CANCELED",
      ];
      expiry = matchingItem.expiryTime || null;
      orderId = matchingItem.latestSuccessfulOrderId || null;
      if (
        !allowedStates.includes(purchaseState) || !expiry ||
        new Date(expiry).getTime() <= Date.now()
      ) {
        return reply({
          error: "Subscription is not currently active.",
          purchaseState,
        }, 403);
      }
      acknowledgementPending =
        purchase.acknowledgementState === "ACKNOWLEDGEMENT_STATE_PENDING";
    } else {
      const url =
        `${GOOGLE_API}/applications/${encodedPackage}` +
        `/purchases/productsv2/tokens/${encodedPurchaseToken}`;
      const purchase = await googleRequest(url, googleToken);
      purchaseState = purchase.purchaseStateContext?.purchaseState || "";
      const lineItems = purchase.productLineItem || [];
      const matchingItem = lineItems.find((item: any) => item.productId === productId);
      if (!matchingItem || purchaseState !== "PURCHASED") {
        return reply({ error: "Lifetime purchase is not confirmed.", purchaseState }, 403);
      }
      orderId = purchase.orderId || null;
      acknowledgementPending =
        purchase.acknowledgementState === "ACKNOWLEDGEMENT_STATE_PENDING";
    }

    const tokenHash = await hashToken(purchaseToken);
    const { data: existing, error: lookupError } = await admin
      .from("play_purchases")
      .select("user_id, product_id")
      .eq("purchase_token_hash", tokenHash)
      .maybeSingle();
    if (lookupError) throw lookupError;
    if (
      existing &&
      (existing.user_id !== userId || existing.product_id !== productId)
    ) {
      return reply({
        error: "This purchase is already linked to another account.",
      }, 409);
    }

    // Confirm the FTA profile exists before recording the verified purchase.
    const { data: profile, error: profileError } = await admin
      .from("profiles")
      .select("subscription_tier, subscription_expiry")
      .eq("id", userId)
      .maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return reply({ error: "FTA profile was not found." }, 404);

    const now = new Date().toISOString();
    if (!existing) {
      const { error } = await admin.from("play_purchases").insert({
        user_id: userId,
        purchase_token_hash: tokenHash,
        product_id: productId,
        purchase_type: product.type,
        purchase_state: purchaseState,
        package_name: PACKAGE,
        expiry_time: expiry,
        order_id: orderId,
        verified_at: now,
        updated_at: now,
      });
      if (error) {
        const { data: owner, error: ownerError } = await admin
          .from("play_purchases")
          .select("user_id, product_id")
          .eq("purchase_token_hash", tokenHash)
          .maybeSingle();
        if (ownerError) throw ownerError;
        if (!owner || owner.user_id !== userId || owner.product_id !== productId) {
          return reply({ error: "Purchase token ownership conflict." }, 409);
        }
      }
    } else {
      const { error } = await admin.from("play_purchases").update({
        purchase_state: purchaseState,
        expiry_time: expiry,
        order_id: orderId,
        verified_at: now,
        updated_at: now,
      }).eq("purchase_token_hash", tokenHash).eq("user_id", userId);
      if (error) throw error;
    }

    const oldTier = profile.subscription_tier || "free";
    let newTier = product.tier;
    let newExpiry = expiry;

    // Preserve an existing Lifetime profile only when this account has a
    // matching server-recorded, Google-verified lifetime purchase.
    const { data: verifiedLifetime, error: lifetimeError } = await admin
      .from("play_purchases")
      .select("user_id")
      .eq("user_id", userId)
      .eq("product_id", "lifetime_pro")
      .eq("purchase_state", "PURCHASED")
      .limit(1)
      .maybeSingle();
    if (lifetimeError) throw lifetimeError;

    if (oldTier === "lifetime" && verifiedLifetime) {
      newTier = "lifetime";
      newExpiry = null;
    }
    const oldExpiryMs = profile.subscription_expiry
      ? new Date(profile.subscription_expiry).getTime()
      : NaN;
    // Only the explicitly approved founder account may retain perpetual Ultimate.
    // Every other account must have a currently verified, unexpired entitlement.
    const perpetualFounderUltimate =
      userId === "48e1a0ba-3f0c-4a2c-98ce-60b14614f6c4" &&
      oldTier === "ultimate" &&
      !profile.subscription_expiry;
    const activeUltimate =
      oldTier === "ultimate" &&
      Number.isFinite(oldExpiryMs) &&
      oldExpiryMs > Date.now();
    if ((perpetualFounderUltimate || activeUltimate) && product.tier === "pro") {
      newTier = "ultimate";
      newExpiry = profile.subscription_expiry;
    }

    const { error: updateError } = await admin.from("profiles").update({
      subscription_tier: newTier,
      subscription_expiry: newExpiry,
    }).eq("id", userId);
    if (updateError) throw updateError;

    if (acknowledgementPending) {
      const acknowledgeUrl = product.type === "subscription"
        ? `${GOOGLE_API}/applications/${encodedPackage}/purchases/subscriptions/${encodeURIComponent(productId)}/tokens/${encodedPurchaseToken}:acknowledge`
        : `${GOOGLE_API}/applications/${encodedPackage}/purchases/products/${encodeURIComponent(productId)}/tokens/${encodedPurchaseToken}:acknowledge`;
      await googleRequest(acknowledgeUrl, googleToken, "POST");
    }

    return reply({ success: true, tier: newTier, expiry: newExpiry, productId });
  } catch (error) {
    console.error("verify-purchase failure:", error);
    return reply({
      error: error instanceof Error ? error.message : "Purchase verification failed.",
    }, 500);
  }
});
