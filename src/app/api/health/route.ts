import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/** Lightweight readiness probe for load balancers, containers, and uptime monitors. */
export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: "nashivra-web",
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
