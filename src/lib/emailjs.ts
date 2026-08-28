import emailjs from "@emailjs/browser";
import { EnquiryFormData } from "@/types";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

if (process.env.NODE_ENV === "development" && (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY)) {
  console.warn(
    "[emailjs] Missing NEXT_PUBLIC_EMAILJS_* env vars — the contact form cannot send email until .env.local is configured. See README.md."
  );
}

export function isEmailjsConfigured(): boolean {
  return Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);
}

export async function sendEnquiry(data: EnquiryFormData): Promise<void> {
  if (!isEmailjsConfigured() || !SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    throw new Error(
      "Email service is not configured yet. Add your EmailJS keys to .env.local (see README.md)."
    );
  }

  await emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      from_name: data.name,
      from_email: data.email,
      project_type: data.projectType,
      message: data.message,
    },
    { publicKey: PUBLIC_KEY }
  );
}
