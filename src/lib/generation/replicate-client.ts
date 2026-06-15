const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Replicate allows 6 creates/min (burst 1) on accounts under $5 credit. */
const MIN_CREATE_INTERVAL_MS = 11_000;
const MAX_CREATE_RETRIES = 15;

let lastPredictionCreateAt = 0;

const getToken = (): string => {
  const token = process.env.REPLICATE_API_TOKEN?.trim();
  if (!token) {
    throw new Error(
      "REPLICATE_API_TOKEN is not set. Add it to .env and restart `npm run dev`. Get one at https://replicate.com/account/api-tokens",
    );
  }
  return token;
};

const resolveOutputUrl = (output: unknown): string => {
  if (typeof output === "string") return output;
  if (Array.isArray(output) && typeof output[0] === "string") return output[0];
  throw new Error("Replicate returned no image URL");
};

const waitForCreateSlot = async (): Promise<void> => {
  const elapsed = Date.now() - lastPredictionCreateAt;
  const waitMs = MIN_CREATE_INTERVAL_MS - elapsed;
  if (waitMs > 0) {
    console.log(`[replicate] spacing requests — waiting ${Math.ceil(waitMs / 1000)}s`);
    await sleep(waitMs);
  }
};

type ReplicateErrorBody = {
  detail?: string;
  status?: number;
  retry_after?: number;
};

const parseReplicateError = (status: number, raw: string): string => {
  try {
    const body = JSON.parse(raw) as ReplicateErrorBody;
    if (body.detail) return body.detail;
  } catch {
    // use raw text
  }
  return raw || `HTTP ${status}`;
};

const createPrediction = async (
  model: string,
  input: Record<string, unknown>,
  token: string,
): Promise<{
  status?: string;
  output?: unknown;
  urls?: { get: string };
}> => {
  for (let attempt = 1; attempt <= MAX_CREATE_RETRIES; attempt++) {
    await waitForCreateSlot();
    lastPredictionCreateAt = Date.now();

    const res = await fetch(`https://api.replicate.com/v1/models/${model}/predictions`, {
      method: "POST",
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "application/json",
        Prefer: "wait=60",
      },
      body: JSON.stringify({ input }),
    });

    if (res.status === 429) {
      const raw = await res.text();
      let retryAfter = 10;
      try {
        const body = JSON.parse(raw) as ReplicateErrorBody;
        retryAfter = body.retry_after ?? retryAfter;
      } catch {
        // default retry
      }
      console.log(
        `[replicate] rate limited (attempt ${attempt}/${MAX_CREATE_RETRIES}) — retry in ${retryAfter}s`,
      );
      lastPredictionCreateAt = Date.now() + retryAfter * 1000;
      await sleep(retryAfter * 1000 + 500);
      continue;
    }

    if (!res.ok) {
      throw new Error(`Replicate error: ${parseReplicateError(res.status, await res.text())}`);
    }

    return (await res.json()) as {
      status?: string;
      output?: unknown;
      urls?: { get: string };
    };
  }

  throw new Error(
    "Replicate rate limit exceeded after retries. Wait a minute and try again, or add more credit to raise limits.",
  );
};

export const pollReplicatePrediction = async (
  predictionUrl: string,
  token: string,
  maxAttempts = 90,
): Promise<unknown> => {
  for (let i = 0; i < maxAttempts; i++) {
    const res = await fetch(predictionUrl, {
      headers: { Authorization: `Token ${token}` },
    });

    if (res.status === 429) {
      const raw = await res.text();
      let retryAfter = 5;
      try {
        const body = JSON.parse(raw) as ReplicateErrorBody;
        retryAfter = body.retry_after ?? retryAfter;
      } catch {
        // default
      }
      await sleep(retryAfter * 1000 + 500);
      continue;
    }

    if (!res.ok) {
      throw new Error(`Replicate poll failed: ${res.status} ${await res.text()}`);
    }

    const data = (await res.json()) as {
      status: string;
      output?: unknown;
      error?: string;
    };

    if (data.status === "succeeded") {
      return data.output;
    }
    if (data.status === "failed" || data.status === "canceled") {
      throw new Error(data.error ?? `Replicate prediction ${data.status}`);
    }

    await sleep(1500);
  }

  throw new Error("Replicate prediction timed out");
};

export const runReplicateModel = async (
  model: string,
  input: Record<string, unknown>,
): Promise<Buffer> => {
  const token = getToken();
  const data = await createPrediction(model, input, token);

  let output = data.output;
  if (data.status !== "succeeded" && data.urls?.get) {
    output = await pollReplicatePrediction(data.urls.get, token);
  }

  const imageUrl = resolveOutputUrl(output);
  const imageRes = await fetch(imageUrl);
  if (!imageRes.ok) {
    throw new Error(`Failed to download Replicate image: ${imageRes.status}`);
  }

  return Buffer.from(await imageRes.arrayBuffer());
};

export const isReplicateConfigured = (): boolean =>
  Boolean(process.env.REPLICATE_API_TOKEN?.trim());
