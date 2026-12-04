import { json } from "@/lib/http";
import { GUARD_PRESETS } from "@/lib/presets";
import { RECORDINGS } from "@/lib/transcripts";

export function GET() {
  const ready = RECORDINGS.length > 0 && GUARD_PRESETS.length > 0;
  return json({
    status: ready ? "ready" : "not_ready",
    checks: { recordings: RECORDINGS.length, guard_presets: GUARD_PRESETS.length },
  }, ready ? 200 : 503);
}
