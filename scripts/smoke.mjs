import { spawn } from "node:child_process";

const port = process.env.SMOKE_PORT || "3201";
const base = `http://127.0.0.1:${port}`;
const routes = ["/", "/healthz", "/readyz"];
const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", "--hostname", "127.0.0.1", "--port", port], { stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, PORT: port } });
let output = "";
child.stdout.on("data", (chunk) => { output += chunk; });
child.stderr.on("data", (chunk) => { output += chunk; });
async function waitForServer() {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`${base}/healthz`, { cache: "no-store" });
      if (response.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 400));
  }
  throw new Error(`server did not become ready\n${output}`);
}
try {
  await waitForServer();
  const failures = [];
  for (const route of routes) {
    const response = await fetch(`${base}${route}`, { cache: "no-store" });
    const text = await response.text();
    if (!response.ok) failures.push(`${route}: HTTP ${response.status}`);
    if (text.length < 20) failures.push(`${route}: response too small`);
  }
  if (failures.length) throw new Error(failures.join("\n"));
  console.log(`smoke ok: ${routes.length} routes`);
} finally {
  child.kill("SIGTERM");
}
