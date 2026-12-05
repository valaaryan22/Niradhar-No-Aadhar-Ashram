"use client";

import { useState } from "react";

export function CloudinaryImageField({
  label,
  value,
  onChange,
  folder = "general",
  usedIn = "website",
}: {
  label: string;
  value: string;
  onChange: (url: string, publicId?: string) => void;
  folder?: string;
  usedIn?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);
      formData.append("usedIn", usedIn);
      formData.append("altText", label);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Image upload failed.");
      } else {
        onChange(data.url, data.publicId);
      }
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="font-label-md text-label-md text-on-surface">
        {label}
      </label>
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        {value ? (
          <img
            src={value}
            alt={label}
            className="w-20 h-16 rounded-DEFAULT object-cover bg-surface-container-low shrink-0 border border-outline-variant/40"
          />
        ) : (
          <div className="w-20 h-16 rounded-DEFAULT bg-surface-container-low flex items-center justify-center text-on-surface-variant shrink-0">
            <span className="material-symbols-outlined text-[22px]">image</span>
          </div>
        )}
        <div className="flex-1 w-full flex flex-col gap-2">
          <input
            type="url"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste image URL or upload file below"
            className="w-full px-3 py-2 rounded-DEFAULT bg-surface-container-low text-on-surface font-body-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          <div className="flex items-center gap-3">
            <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm hover:bg-primary hover:text-on-primary transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-[16px]">
                cloud_upload
              </span>
              <span>{uploading ? "Uploading..." : "Upload Image"}</span>
              <input
                type="file"
                accept="image/*"
                disabled={uploading}
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
            {value && (
              <button
                type="button"
                onClick={() => onChange("", "")}
                className="font-label-sm text-error hover:underline cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>
      {error && (
        <p className="font-body-sm text-error bg-error-container px-3 py-1.5 rounded-DEFAULT">
          {error}
        </p>
      )}
    </div>
  );
}
