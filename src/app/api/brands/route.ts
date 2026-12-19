import { NextResponse } from "next/server";
import { getAllBrands } from "@/lib/brandStore";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getAllBrands(), { headers: { "Cache-Control": "no-store" } });
}
