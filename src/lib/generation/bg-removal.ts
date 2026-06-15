import path from "path";

export const isBgRemovalEnabled = (): boolean =>
  process.env.ENABLE_BG_REMOVAL !== "false";

let assetsConfigured = false;

const getConfig = () => {
  const distPath = path.join(
    process.cwd(),
    "node_modules",
    "@imgly",
    "background-removal-node",
    "dist",
  );
  return {
    model: "medium" as const,
    output: { format: "image/png" as const, quality: 0.95 },
    publicPath: `file://${distPath}/`,
  };
};

export const removeImageBackground = async (buffer: Buffer): Promise<Buffer> => {
  if (!isBgRemovalEnabled()) return buffer;

  try {
    const { removeBackground } = await import("@imgly/background-removal-node");
    const config = getConfig();
    assetsConfigured = true;

    const blob = await removeBackground(
      new Uint8Array(buffer),
      config,
    );
    const arrayBuffer = await blob.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch (error) {
    const message = error instanceof Error ? error.message : "bg removal failed";
    console.warn(`[bg-removal] skipped: ${message}`);
    return buffer;
  }
};

export const isBgRemovalConfigured = (): boolean =>
  isBgRemovalEnabled() && assetsConfigured;
