import { NextResponse } from "next/server";

function allowedOrigins() {
  return (process.env.FATHOM_ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function corsHeaders(origin?: string | null) {
  const allowed = origin ? allowedOrigins().includes(origin) : false;
  return {
    ...(allowed && origin ? { "Access-Control-Allow-Origin": origin, Vary: "Origin" } : {}),
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export function json(body: unknown, status = 200, origin?: string | null) {
  return NextResponse.json(body, { status, headers: corsHeaders(origin) });
}

export function options(origin?: string | null) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(origin) });
}
