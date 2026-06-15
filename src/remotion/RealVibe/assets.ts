import { staticFile } from "remotion";

export const resolveAssetSrc = (path: string) => {
  if (
    path.startsWith("blob:") ||
    path.startsWith("http") ||
    path.startsWith("data:")
  ) {
    return path;
  }
  if (path.startsWith("/generated/")) {
    return path;
  }
  if (path.startsWith("/assets/")) {
    return staticFile(path.replace(/^\//, ""));
  }
  return path;
};
