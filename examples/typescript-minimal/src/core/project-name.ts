import { err, ok, type Result } from "./result.js";

export type ProjectNameErrorCode = "EMPTY" | "TOO_LONG" | "INVALID_FORMAT";

export interface ProjectNameError {
  readonly code: ProjectNameErrorCode;
  readonly message: string;
}

const MAX_LENGTH = 48;
const VALID_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function normalizeProjectName(
  raw: string,
): Result<string, ProjectNameError> {
  const normalized = raw
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");

  if (normalized.length === 0) {
    return err({
      code: "EMPTY",
      message: "Project name must not be empty.",
    });
  }

  if (normalized.length > MAX_LENGTH) {
    return err({
      code: "TOO_LONG",
      message: `Project name must be at most ${MAX_LENGTH} characters.`,
    });
  }

  if (!VALID_SLUG.test(normalized)) {
    return err({
      code: "INVALID_FORMAT",
      message:
        "Project name must use lowercase ASCII letters, digits, and single hyphens.",
    });
  }

  return ok(normalized);
}
