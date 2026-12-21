import { execSync } from "node:child_process";

// On Cloudflare Workers Builds the pipeline is:
//   npm run build   →   npx wrangler deploy
// `wrangler deploy` detects the OpenNext project and expects the compiled
// output in `.open-next/`, which a plain `next build` does not produce.
// So right after the Next.js build (as npm's postbuild hook) we generate the
// OpenNext bundle - only on Cloudflare CI, keeping local builds untouched.
// `--skipNextBuild` reuses the `.next` output we just built (no recursion).
const onCloudflare = Boolean(process.env.WORKERS_CI || process.env.CF_PAGES);

if (onCloudflare) {
  execSync("npx opennextjs-cloudflare build --skipNextBuild", {
    stdio: "inherit",
  });
}
