import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const nextCacheDir = path.join(rootDir, ".next");
const outDir = path.join(rootDir, "out");
const nextBin = path.join(rootDir, "node_modules", "next", "dist", "bin", "next");

if (fs.existsSync(nextCacheDir)) {
  fs.rmSync(nextCacheDir, { recursive: true, force: true });
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/Sowmiks_Portfolio_Latest";

execFileSync(process.execPath, [nextBin, "build"], {
  stdio: "inherit",
  env: {
    ...process.env,
    STATIC_EXPORT: "true",
    NEXT_PUBLIC_STATIC_EXPORT: "true",
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
});

if (fs.existsSync(outDir)) {
  fs.writeFileSync(path.join(outDir, ".nojekyll"), "");
}
