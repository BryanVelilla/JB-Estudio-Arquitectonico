import { Resend } from "resend";

export function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

export const RECIPIENT_EMAIL =
  process.env.RECIPIENT_EMAIL ?? "arquitecto@estudiovértice.com";
export const FROM_EMAIL =
  process.env.FROM_EMAIL ?? "noreply@estudiovértice.com";
