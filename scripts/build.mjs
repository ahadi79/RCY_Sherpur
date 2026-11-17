import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function run(bin, args) {
  const result = spawnSync(process.execPath, [resolve(projectRoot, bin), ...args], {
    cwd: projectRoot,
    stdio: "inherit",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if (process.env.NEXT_PUBLIC_TINA_CLIENT_ID && process.env.TINA_TOKEN) {
  run("node_modules/@tinacms/cli/bin/tinacms", ["build"]);
} else {
  console.info("Skipping Tina admin build: configure NEXT_PUBLIC_TINA_CLIENT_ID and TINA_TOKEN to enable hosted editing.");
}

run("node_modules/next/dist/bin/next", ["build"]);
