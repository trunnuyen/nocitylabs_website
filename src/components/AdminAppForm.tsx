"use client";

import { useState } from "react";
import { saveApp } from "@/app/admin/actions";
import { App } from "@prisma/client";

export default function AdminAppForm({ app, isNew }: { app: App | null, isNew: boolean }) {
  const [iconFile, setIconFile] = useState<File | null>(null);
  const [screenshotFiles, setScreenshotFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const screenshotsStr = app && app.screenshots ? JSON.parse(app.screenshots).join('\n') : "";
  const featuresStr = app && app.features ? JSON.parse(app.features).join('\n') : "";

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true);

    if (iconFile) {
      formData.set("iconFile", iconFile);
    }

    formData.delete("screenshotFiles");
    screenshotFiles.forEach(file => {
      formData.append("screenshotFiles", file);
    });

    try {
      await saveApp(formData);
    } catch (error) {
      console.error(error);
      setIsSubmitting(false);
    }
  }

  function handleIconSelect(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      setIconFile(e.target.files[0]);
    }
  }

  function handleScreenshotsSelect(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setScreenshotFiles(prev => [...prev, ...newFiles]);
      e.target.value = ""; // Clear input to allow re-selecting the same file if needed
    }
  }

  function removeScreenshot(indexToRemove: number) {
    setScreenshotFiles(prev => prev.filter((_, idx) => idx !== indexToRemove));
  }

  return (
    <form action={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'var(--card-bg)', padding: '2rem', borderRadius: '1rem', border: '1px solid var(--card-border)' }}>
      <input type="hidden" name="originalId" value={isNew ? 'new' : app?.id} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <label>App ID (URL slug)</label>
        <input name="id" defaultValue={app?.id || ""} required style={{ padding: '0.75rem', borderRadius: '0.5rem', background: 'transparent', border: '1px solid var(--card-border)', color: 'var(--text-primary)' }} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <input type="checkbox" name="pinned" defaultChecked={app?.pinned || false} id="pinned" style={{ width: '1.2rem', height: '1.2rem', cursor: 'pointer' }} />
        <label htmlFor="pinned" style={{ cursor: 'pointer', fontWeight: 500, color: 'var(--text-primary)' }}>Pin this app to the Homepage Featured section</label>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <label>Title</label>
        <input name="title" defaultValue={app?.title || ""} required style={{ padding: '0.75rem', borderRadius: '0.5rem', background: 'transparent', border: '1px solid var(--card-border)', color: 'var(--text-primary)' }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <label>Short Description</label>
        <input name="shortDescription" defaultValue={app?.shortDescription || ""} required style={{ padding: '0.75rem', borderRadius: '0.5rem', background: 'transparent', border: '1px solid var(--card-border)', color: 'var(--text-primary)' }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <label>Full Description</label>
        <textarea name="description" defaultValue={app?.description || ""} required rows={4} style={{ padding: '0.75rem', borderRadius: '0.5rem', background: 'transparent', border: '1px solid var(--card-border)', color: 'var(--text-primary)', fontFamily: 'inherit' }} />
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          <label>Tag (e.g. Flutter)</label>
          <input name="tag" defaultValue={app?.tag || ""} required style={{ padding: '0.75rem', borderRadius: '0.5rem', background: 'transparent', border: '1px solid var(--card-border)', color: 'var(--text-primary)' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          <label>Icon / Logo</label>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {iconFile ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '0.5rem', flex: 1 }}>
                <span style={{ flex: 1, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{iconFile.name}</span>
                <button type="button" onClick={() => setIconFile(null)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}>Remove</button>
              </div>
            ) : (
              <input type="file" accept="image/*" onChange={handleIconSelect} style={{ flex: 1, padding: '0.5rem', background: 'transparent' }} />
            )}
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>OR</span>
            <input name="icon" defaultValue={app?.icon || "📱"} style={{ flex: 1, padding: '0.75rem', borderRadius: '0.5rem', background: 'transparent', border: '1px solid var(--card-border)', color: 'var(--text-primary)' }} placeholder="Emoji or path" />
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          <label>Play Store URL</label>
          <input name="playStore" defaultValue={app?.playStore || ""} style={{ padding: '0.75rem', borderRadius: '0.5rem', background: 'transparent', border: '1px solid var(--card-border)', color: 'var(--text-primary)' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          <label>App Store URL</label>
          <input name="appStore" defaultValue={app?.appStore || ""} style={{ padding: '0.75rem', borderRadius: '0.5rem', background: 'transparent', border: '1px solid var(--card-border)', color: 'var(--text-primary)' }} />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <label style={{ marginBottom: '-0.5rem' }}>Screenshots to Upload</label>

        {screenshotFiles.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {screenshotFiles.map((file, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '0.5rem' }}>
                <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{file.name}</span>
                <button type="button" onClick={() => removeScreenshot(idx)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem' }}>Remove</button>
              </div>
            ))}
          </div>
        )}

        <div style={{ padding: '1rem', border: '1px dashed var(--card-border)', borderRadius: '0.5rem', textAlign: 'center' }}>
          <input type="file" id="screenshotUpload" accept="image/*" multiple onChange={handleScreenshotsSelect} style={{ display: 'none' }} />
          <label htmlFor="screenshotUpload" className="btn btn-secondary" style={{ display: 'inline-block', cursor: 'pointer', margin: 0 }}>+ Select Screenshots</label>
        </div>

        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '1rem' }}>Existing screenshots (delete lines to remove):</p>
        <textarea name="screenshots" defaultValue={screenshotsStr} rows={3} style={{ padding: '0.75rem', borderRadius: '0.5rem', background: 'transparent', border: '1px solid var(--card-border)', color: 'var(--text-primary)', fontFamily: 'inherit' }} placeholder="/screenshots/app1.png&#10;/screenshots/app2.png" />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <label>Features (One feature per line)</label>
        <textarea name="features" defaultValue={featuresStr} rows={4} style={{ padding: '0.75rem', borderRadius: '0.5rem', background: 'transparent', border: '1px solid var(--card-border)', color: 'var(--text-primary)', fontFamily: 'inherit' }} placeholder="Dark mode support&#10;Offline sync" />
      </div>

      <button type="submit" disabled={isSubmitting} className="btn btn-primary" style={{ marginTop: '1rem', opacity: isSubmitting ? 0.7 : 1 }}>
        {isSubmitting ? "Saving..." : isNew ? "Create App" : "Save Changes"}
      </button>
    </form>
  );
}
