import { createHmac } from "crypto";

const DEFAULT_BASE_URL = "https://api-singapore.klingai.com";
const POLL_INTERVAL_MS = 3000;
const POLL_TIMEOUT_MS = 300_000;

type KlingApiResponse = {
  code: number;
  message: string;
  request_id?: string;
  data?: {
    task_id: string;
    task_status?: string;
    task_status_msg?: string;
    task_result?: {
      images?: { index?: number; url: string }[];
    };
  };
};

let cachedToken: { value: string; expiresAt: number } | null = null;

const base64Url = (input: string | Buffer): string => {
  const buf = typeof input === "string" ? Buffer.from(input) : input;
  return buf
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
};

export const createKlingJwt = (accessKey: string, secretKey: string): string => {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = base64Url(
    JSON.stringify({
      iss: accessKey,
      exp: now + 1800,
      nbf: now - 5,
    }),
  );
  const data = `${header}.${payload}`;
  const signature = base64Url(createHmac("sha256", secretKey).update(data).digest());
  return `${data}.${signature}`;
};

const getKlingAuthToken = (): string => {
  const accessKey = process.env.KLING_ACCESS_KEY?.trim();
  const secretKey = process.env.KLING_SECRET_KEY?.trim();

  if (!accessKey || !secretKey) {
    throw new Error(
      "KLING_ACCESS_KEY and KLING_SECRET_KEY are required. Create keys at https://app.klingai.com/global/dev",
    );
  }

  const now = Date.now();
  if (cachedToken && cachedToken.expiresAt > now + 5 * 60_000) {
    return cachedToken.value;
  }

  const value = createKlingJwt(accessKey, secretKey);
  cachedToken = { value, expiresAt: now + 25 * 60_000 };
  return value;
};

const getBaseUrl = (): string =>
  process.env.KLING_API_BASE_URL?.trim() || DEFAULT_BASE_URL;

const klingRequest = async (
  method: "GET" | "POST",
  path: string,
  body?: Record<string, unknown>,
): Promise<KlingApiResponse> => {
  const token = getKlingAuthToken();
  const url =
    method === "GET" && body
      ? `${getBaseUrl()}${path}?${new URLSearchParams(
          Object.entries(body).map(([k, v]) => [k, String(v)]),
        )}`
      : `${getBaseUrl()}${path}`;

  const response = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: method === "POST" ? JSON.stringify(body) : undefined,
  });

  const json = (await response.json()) as KlingApiResponse;

  if (!response.ok || json.code !== 0) {
    throw new Error(
      json.message ||
        `Kling API error (${response.status}) on ${path}`,
    );
  }

  return json;
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export type KlingOmniImageOptions = {
  prompt: string;
  aspectRatio?: string;
  resolution?: "1k" | "2k" | "4k";
  modelName?: string;
};

export const generateOmniImage = async (
  options: KlingOmniImageOptions,
): Promise<Buffer> => {
  const prompt = options.prompt.slice(0, 2500);
  const create = await klingRequest("POST", "/v1/images/omni-image", {
    model_name: options.modelName ?? process.env.KLING_IMAGE_MODEL ?? "kling-v3-omni",
    prompt,
    aspect_ratio: options.aspectRatio ?? process.env.KLING_ASPECT_RATIO ?? "9:16",
    resolution: options.resolution ?? process.env.KLING_IMAGE_RESOLUTION ?? "2k",
    result_type: "single",
    n: 1,
    watermark_info: { enabled: false },
  });

  const taskId = create.data?.task_id;
  if (!taskId) {
    throw new Error("Kling API did not return a task_id");
  }

  console.log(`[kling] omni-image task created: ${taskId}`);

  const started = Date.now();
  while (Date.now() - started < POLL_TIMEOUT_MS) {
    await sleep(POLL_INTERVAL_MS);

    const status = await klingRequest("GET", `/v1/images/omni-image/${taskId}`);
    const taskStatus = status.data?.task_status;

    if (taskStatus === "submitted" || taskStatus === "processing") {
      console.log(`[kling] task ${taskId} status: ${taskStatus}`);
      continue;
    }

    if (taskStatus === "failed") {
      throw new Error(
        status.data?.task_status_msg ?? "Kling image generation failed",
      );
    }

    if (taskStatus === "succeed") {
      const imageUrl = status.data?.task_result?.images?.[0]?.url;
      if (!imageUrl) {
        throw new Error("Kling task succeeded but returned no image URL");
      }

      const imageRes = await fetch(imageUrl);
      if (!imageRes.ok) {
        throw new Error(`Failed to download Kling image: ${imageRes.status}`);
      }

      console.log(`[kling] image ready for task ${taskId}`);
      return Buffer.from(await imageRes.arrayBuffer());
    }
  }

  throw new Error(`Kling image generation timed out after ${POLL_TIMEOUT_MS / 1000}s`);
};

export const isKlingConfigured = (): boolean =>
  Boolean(process.env.KLING_ACCESS_KEY?.trim()) &&
  Boolean(process.env.KLING_SECRET_KEY?.trim());
