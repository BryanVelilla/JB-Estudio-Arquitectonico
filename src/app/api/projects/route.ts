import { NextResponse } from "next/server";
import { PROJECT_CATALOG } from "@/lib/projectCatalog";
import { getUploadedProjects } from "@/lib/projectStore";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json([...await getUploadedProjects(), ...PROJECT_CATALOG], { headers: { "Cache-Control": "no-store" } });
}
