// The variable NAMES this sandbox expects from Vault (via the sync). Names only: values are never read into
// anything that is rendered or returned, only tested for "set" (present and not empty).
export const EXPECTED = [
  "SANDBOX_GREETING",
  "SANDBOX_DB_URL",
  "SANDBOX_API_KEY",
  "NEXT_PUBLIC_SANDBOX_SITE_NAME", // public name: shown as set/unset like the others, never its value
];

// Where this deployment runs, from Vercel's own system variables (not secrets). Only these two are shown with a value.
const CONTEXT = ["VERCEL_ENV", "VERCEL_GIT_COMMIT_REF"];

export function report() {
  const vars = EXPECTED.map((name) => ({
    name,
    isPublic: name.startsWith("NEXT_PUBLIC_"),
    set: typeof process.env[name] === "string" && process.env[name].length > 0, // dynamic lookup: read at request time
  }));
  const context = Object.fromEntries(CONTEXT.map((name) => [name, process.env[name] || null]));
  return { context, vars, setCount: vars.filter((v) => v.set).length, total: vars.length };
}
