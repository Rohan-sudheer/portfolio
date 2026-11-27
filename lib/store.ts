import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import type { Project } from "./types";

/*
 * Projects live in data/projects.json and images in data/uploads/.
 * This works for `next dev` and any self-hosted `next start` server with a
 * writable disk. Serverless hosts (e.g. Vercel) have a read-only filesystem,
 * so edits there would need a database / blob store instead.
 */
const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "projects.json");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");

export async function getProjects(): Promise<Project[]> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    const list = JSON.parse(raw) as Project[];
    return list.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
}

export async function getProject(slug: string) {
  return (await getProjects()).find((p) => p.slug === slug);
}

async function writeAll(list: Project[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(list, null, 2) + "\n");
  await fs.rename(tmp, FILE); // atomic replace
}

/** Insert or replace. `originalSlug` lets an edit rename the slug. */
export async function upsertProject(project: Project, originalSlug?: string) {
  const list = await getProjects();
  const key = originalSlug ?? project.slug;
  const idx = list.findIndex((p) => p.slug === key);
  if (idx === -1) list.push(project);
  else list[idx] = project;
  await writeAll(list);
}

export async function deleteProject(slug: string) {
  const list = await getProjects();
  const target = list.find((p) => p.slug === slug);
  await writeAll(list.filter((p) => p.slug !== slug));
  return target;
}

const SAFE_FILE = /^[a-z0-9][a-z0-9._-]{0,120}$/i;
export function uploadPath(name: string) {
  if (!SAFE_FILE.test(name) || name.includes("..")) return null;
  return path.join(UPLOAD_DIR, name);
}

export async function removeUpload(name: string) {
  const p = uploadPath(name);
  if (!p) return;
  const stillUsed = (await getProjects()).some((x) => x.image === name);
  if (!stillUsed) await fs.rm(p, { force: true });
}
