import { ValidationError } from "./validation-error";

const SAVE_PREFIXES = ["^", "~", ""];

/**
 * Resolve the range prefix that is written in front of updated local dependency versions.
 * `exact` takes precedence so that existing `--exact` configurations keep their meaning.
 * @see https://docs.npmjs.com/cli/using-npm/config#save-prefix
 */
export function getSavePrefix({ exact, savePrefix }: { exact?: boolean; savePrefix?: string }): string {
  if (exact) {
    return "";
  }

  if (savePrefix === undefined) {
    return "^";
  }

  if (!SAVE_PREFIXES.includes(savePrefix)) {
    throw new ValidationError(
      "EINVALIDSAVEPREFIX",
      `Invalid --save-prefix ${JSON.stringify(savePrefix)}. Use "^", "~" or "" (exact).`
    );
  }

  return savePrefix;
}
