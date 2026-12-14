import { NextResponse } from "next/server";
import { getAllProjects } from "@/lib/projectStore";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getAllProjects(), { headers: { "Cache-Control": "no-store" } });
}
