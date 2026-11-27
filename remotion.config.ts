/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";
import { existsSync } from "node:fs";

Config.setRspack(true);
Config.setVideoImageFormat("png");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);

// This machine's sandbox cannot write to ~/Library/Caches/remotion, so use the
// installed Chrome instead of downloading Chrome Headless Shell.
const browserCandidates = [
  process.env.REMOTION_BROWSER_EXECUTABLE,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
].filter((path): path is string => Boolean(path));

const browserExecutable = browserCandidates.find((path) => existsSync(path));

if (browserExecutable) {
  Config.setBrowserExecutable(browserExecutable);
  Config.setChromeMode("chrome-for-testing");
}
