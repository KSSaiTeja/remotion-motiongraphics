import fs from "fs/promises";
import path from "path";

export const ensureJobDir = async (jobId: string): Promise<string> => {
  const dir = path.join(process.cwd(), "public", "generated", jobId);
  await fs.mkdir(dir, { recursive: true });
  return dir;
};

export const saveGeneratedAsset = async (
  jobId: string,
  filename: string,
  data: Buffer | string,
): Promise<string> => {
  const dir = await ensureJobDir(jobId);
  const filePath = path.join(dir, filename);
  await fs.writeFile(filePath, typeof data === "string" ? data : new Uint8Array(data));
  return `/generated/${jobId}/${filename}`;
};

export const createJobId = (): string =>
  `job-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
