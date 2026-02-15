"use client";

import { useState, useRef } from "react";
import { Upload, FileText, ImageIcon, X, Check } from "lucide-react";

interface FileItem {
  name: string;
  size: string;
  type: "pdf" | "image";
  uploading: boolean;
  done: boolean;
}

export function SectionUpload() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFile = (name: string) => {
    const type = name.match(/\.(png|jpg|jpeg|gif|webp)$/i) ? "image" as const : "pdf" as const;
    const sizeKB = Math.floor(Math.random() * 4000) + 200;
    const size = sizeKB > 1000 ? `${(sizeKB / 1024).toFixed(1)} MB` : `${sizeKB} KB`;
    const f: FileItem = { name, size, type, uploading: true, done: false };
    setFiles((prev) => [...prev, f]);
    setTimeout(() => {
      setFiles((prev) => prev.map((x) => x.name === name ? { ...x, uploading: false, done: true } : x));
    }, 2200);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false);
    if (e.dataTransfer.files.length) addFile(e.dataTransfer.files[0].name);
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) addFile(e.target.files[0].name);
  };

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>File Upload</h2>

      {/* Drop Zone */}
      <div
        className="relative flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl p-10 transition-all"
        style={{
          background: dragOver ? "var(--surface-selected)" : "var(--surface-card)",
          border: `2px dashed ${dragOver ? "var(--accent)" : "var(--border)"}`,
        }}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input ref={inputRef} type="file" className="hidden" onChange={handleInput} />
        <div className="flex h-12 w-12 items-center justify-center rounded-full" style={{ background: "var(--surface-selected)" }}>
          <Upload className="h-6 w-6" style={{ color: "var(--accent)" }} />
        </div>
        <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
          Drag files here or click to browse
        </p>
        <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
          PDF, PNG, JPG up to 10MB
        </p>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="flex flex-col gap-2">
          {files.map((f) => (
            <div
              key={f.name}
              className="relative flex items-center gap-3 overflow-hidden rounded-xl px-4 py-3"
              style={{ background: "var(--surface-card)", border: "1px solid var(--card-border)" }}
            >
              {/* Upload progress */}
              {f.uploading && (
                <div className="absolute bottom-0 left-0 h-[3px] animate-upload-progress" style={{ background: "var(--accent)", opacity: 0.6 }} />
              )}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" style={{ background: f.type === "pdf" ? "var(--error-bg)" : "var(--info-bg)" }}>
                {f.type === "pdf" ? <FileText className="h-4 w-4" style={{ color: "var(--error)" }} /> : <ImageIcon className="h-4 w-4" style={{ color: "var(--info)" }} />}
              </div>
              <div className="flex flex-1 flex-col">
                <span className="text-sm font-medium" style={{ color: "var(--foreground)" }}>{f.name}</span>
                <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>{f.size}</span>
              </div>
              {f.done && <Check className="h-4 w-4" style={{ color: "var(--success)" }} />}
              <button
                className="flex h-7 w-7 items-center justify-center rounded-lg transition-colors"
                style={{ color: "var(--muted-foreground)" }}
                onClick={() => setFiles(files.filter((x) => x.name !== f.name))}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Demo buttons */}
      <div className="flex gap-2">
        <button
          className="rounded-xl px-4 py-2 text-xs font-medium transition-all"
          style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--foreground)" }}
          onClick={() => addFile("Bill-of-Lading-BL2026.pdf")}
        >
          + Demo PDF
        </button>
        <button
          className="rounded-xl px-4 py-2 text-xs font-medium transition-all"
          style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--foreground)" }}
          onClick={() => addFile("container-photo.jpg")}
        >
          + Demo Image
        </button>
      </div>
    </section>
  );
}
