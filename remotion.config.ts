/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);

// Bulut ortamında remotion.media'dan tarayıcı indirilemiyor; varsa hazır kurulu Chromium kullanılır.
// Kendi bilgisayarında bu dosya yoksa Remotion kendi tarayıcısını indirir.
import { existsSync } from "node:fs";
const CLOUD_CHROME = "/opt/pw-browsers/chromium-1243/real/chrome-linux64/chrome";
if (existsSync(CLOUD_CHROME)) {
  Config.setBrowserExecutable(CLOUD_CHROME);
}
