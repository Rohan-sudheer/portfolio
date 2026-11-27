"use server";

import { randomBytes } from "node:crypto";
import { promises as fs } from "node:fs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  authConfigured, checkPassword, clearFailures, createSession, destroySession, isAdmin, loginLocked, recordFailure,
} from "@/lib/auth";
import { deleteProject, getProjects, removeUpload, upsertProject, UPLOAD_DIR, uploadPath } from "@/lib/store";
import { isCategory, type Project } from "@/lib/types";

export type FormState = { error?: string; ok?: string };

const READ_ONLY =
  "This host has a read-only filesystem (e.g. Vercel), so edits can't be saved here. " +
  "Edit locally with `npm run dev`, then commit and push, or move storage to a database.";

const isReadOnlyError = (e: unknown) =>
  ["EROFS", "EACCES", "EPERM"].includes((e as NodeJS.ErrnoException)?.code ?? "");

async function clientKey() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "local";
}

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const key = await clientKey();
  if (!authConfigured())
    return { error: "Admin isn't configured on this server: set ADMIN_PASSWORD and ADMIN_SECRET (32+ chars) as environment variables, then redeploy." };
  if (loginLocked(key)) return { error: "Too many attempts. Try again in 10 minutes." };
  const password = String(form.get("password") ?? "");
  if (!checkPassword(password)) {
    recordFailure(key);
    await new Promise((r) => setTimeout(r, 600));
    return { error: "Incorrect password." };
  }
  clearFailures(key);
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

const MAX_IMAGE = 8 * 1024 * 1024;
function sniff(buf: Buffer): string | null {
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpg";
  if (buf.subarray(0, 4).toString() === "RIFF" && buf.subarray(8, 12).toString() === "WEBP") return "webp";
  if (buf.subarray(0, 4).toString() === "GIF8") return "gif";
  return null;
}

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

const list = (v: FormDataEntryValue | null, sep: RegExp) =>
  String(v ?? "").split(sep).map((x) => x.trim()).filter(Boolean);

function safeUrl(v: string) {
  if (!v) return "";
  try {
    const u = new URL(v);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
  } catch {
    return null;
  }
}

export async function saveProject(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();

  const original = String(form.get("originalSlug") ?? "") || undefined;
  const title = String(form.get("title") ?? "").trim();
  const slug = slugify(String(form.get("slug") ?? "") || title);
  const category = String(form.get("category") ?? "");
  const summary = String(form.get("summary") ?? "").trim();
  const github = safeUrl(String(form.get("github") ?? "").trim());
  const demo = safeUrl(String(form.get("demo") ?? "").trim());

  if (!title) return { error: "Title is required." };
  if (!slug) return { error: "Slug is required." };
  if (!isCategory(category)) return { error: "Pick a category." };
  if (!summary) return { error: "Summary is required." };
  if (github === null || demo === null) return { error: "Links must start with http:// or https://." };

  const all = await getProjects();
  if (all.some((p) => p.slug === slug && p.slug !== original)) {
    return { error: `Another project already uses the slug “${slug}”.` };
  }
  const existing = original ? all.find((p) => p.slug === original) : undefined;
  if (original && !existing) return { error: "That project no longer exists." };

  let image = existing?.image ?? "";
  const oldImage = image;
  if (form.get("removeImage") === "on") image = "";

  const file = form.get("image");
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_IMAGE) return { error: "Image must be 8 MB or smaller." };
    const buf = Buffer.from(await file.arrayBuffer());
    const ext = sniff(buf);
    if (!ext) return { error: "Image must be a PNG, JPG, WEBP or GIF." };
    const name = `${slug}-${randomBytes(4).toString("hex")}.${ext}`;
    try {
      await fs.mkdir(UPLOAD_DIR, { recursive: true });
      await fs.writeFile(uploadPath(name)!, buf);
    } catch (e) {
      if (isReadOnlyError(e)) return { error: READ_ONLY };
      throw e;
    }
    image = name;
  }

  const order = Number(form.get("order"));
  const project: Project = {
    slug,
    title,
    category,
    year: String(form.get("year") ?? "").trim(),
    role: String(form.get("role") ?? "").trim(),
    summary,
    description: String(form.get("description") ?? "").replace(/\r\n/g, "\n").trim(),
    highlights: list(form.get("highlights"), /\n/),
    tech: list(form.get("tech"), /[,\n]/),
    image,
    github,
    demo,
    order: Number.isFinite(order) ? order : all.length + 1,
  };

  try {
    await upsertProject(project, original);
  } catch (e) {
    if (isReadOnlyError(e)) return { error: READ_ONLY };
    throw e;
  }
  if (oldImage && oldImage !== image) await removeUpload(oldImage);

  revalidatePath("/", "layout");
  redirect(`/admin?saved=${encodeURIComponent(slug)}`);
}

export async function removeProject(form: FormData) {
  await requireAdmin();
  const slug = String(form.get("slug") ?? "");
  const gone = await deleteProject(slug);
  if (gone?.image) await removeUpload(gone.image);
  revalidatePath("/", "layout");
  redirect("/admin");
}
