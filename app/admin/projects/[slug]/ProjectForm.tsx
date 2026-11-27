"use client";

import { useActionState, useState } from "react";
import { saveProject, type FormState } from "../../actions";
import { CATEGORIES, type Project } from "@/lib/types";

export default function ProjectForm({ project, nextOrder }: { project?: Project; nextOrder: number }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveProject, {});
  const [preview, setPreview] = useState<string | null>(project?.image ? `/media/${project.image}` : null);
  const p = project;

  return (
    <form action={action} className="admin-form editor">
      <input type="hidden" name="originalSlug" value={p?.slug ?? ""} />

      <div className="editor-grid">
        <div className="editor-col">
          <label className="field">
            <span>Title *</span>
            <input name="title" defaultValue={p?.title} required />
          </label>
          <div className="field-row">
            <label className="field">
              <span>URL slug</span>
              <input name="slug" defaultValue={p?.slug} placeholder="auto from title" pattern="[a-z0-9-]*" />
            </label>
            <label className="field">
              <span>Category *</span>
              <select name="category" defaultValue={p?.category ?? "robotics"}>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="field-row three">
            <label className="field">
              <span>Year</span>
              <input name="year" defaultValue={p?.year} placeholder="2026" />
            </label>
            <label className="field">
              <span>Role</span>
              <input name="role" defaultValue={p?.role} placeholder="Solo / Team lead" />
            </label>
            <label className="field">
              <span>Order</span>
              <input name="order" type="number" defaultValue={p?.order ?? nextOrder} />
            </label>
          </div>
          <label className="field">
            <span>Short summary * <em>shown on the card</em></span>
            <textarea name="summary" rows={3} defaultValue={p?.summary} required />
          </label>
          <label className="field">
            <span>Full description <em>blank line between paragraphs</em></span>
            <textarea name="description" rows={9} defaultValue={p?.description} />
          </label>
          <label className="field">
            <span>Key highlights <em>one per line</em></span>
            <textarea name="highlights" rows={5} defaultValue={p?.highlights.join("\n")} />
          </label>
        </div>

        <div className="editor-col">
          <div className="field">
            <span>Cover image <em>PNG, JPG, WEBP or GIF · max 8 MB</em></span>
            <div className="image-drop">
              {preview ? <img src={preview} alt="" /> : <span className="muted small">No image</span>}
            </div>
            <input
              type="file"
              name="image"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setPreview(URL.createObjectURL(f));
              }}
            />
            {p?.image && (
              <label className="check">
                <input type="checkbox" name="removeImage" /> Remove current image
              </label>
            )}
          </div>
          <label className="field">
            <span>Tech stack <em>comma separated</em></span>
            <textarea name="tech" rows={3} defaultValue={p?.tech.join(", ")} placeholder="Python, PyTorch, ROS 2" />
          </label>
          <label className="field">
            <span>GitHub URL</span>
            <input name="github" type="url" defaultValue={p?.github} placeholder="https://github.com/…" />
          </label>
          <label className="field">
            <span>Live demo URL</span>
            <input name="demo" type="url" defaultValue={p?.demo} placeholder="https://…" />
          </label>
        </div>
      </div>

      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <div className="editor-footer">
        <button className="btn btn-accent" disabled={pending}>
          {pending ? "Saving…" : p ? "Save changes" : "Create project"}
        </button>
      </div>
    </form>
  );
}
