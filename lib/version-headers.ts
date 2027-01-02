import { getAppVersion } from "./version";

export function forgeguardVersionHeaders(): Record<string, string> {
  return { "X-ForgeGuard-Version": getAppVersion() };
}
