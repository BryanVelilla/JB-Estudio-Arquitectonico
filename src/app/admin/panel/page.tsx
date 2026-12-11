import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminPanelClient from "./AdminPanelClient";
import { isSessionValid, SESSION_COOKIE } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export default function AdminPanelPage() {
  if (!isSessionValid(cookies().get(SESSION_COOKIE)?.value)) redirect("/admin");
  return <AdminPanelClient />;
}
