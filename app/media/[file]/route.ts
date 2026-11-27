import { promises as fs } from "node:fs";
import { uploadPath } from "@/lib/store";

const TYPES: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
};

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const type = TYPES[file.split(".").pop()?.toLowerCase() ?? ""];
  const p = uploadPath(file);
  if (!type || !p) return new Response("Not found", { status: 404 });
  try {
    const body = await fs.readFile(p);
    return new Response(body, {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
