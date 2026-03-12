"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { mockFiles } from "@/lib/api/mock/files";

interface KnowledgeFile {
  id: string;
  name: string;
  size: number;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const initialFiles: KnowledgeFile[] = mockFiles
  .filter((f) => f.type === "pdf" || f.type === "document")
  .slice(0, 4)
  .map((f) => ({ id: f.id, name: f.name, size: f.size }));

export function KnowledgeUpload() {
  const [files, setFiles] = useState<KnowledgeFile[]>(initialFiles);

  const onDrop = useCallback((accepted: File[]) => {
    const newFiles: KnowledgeFile[] = accepted.map((file) => ({
      id: `kf-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name,
      size: file.size,
    }));
    setFiles((prev) => [...newFiles, ...prev]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "text/plain": [".txt", ".md"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
    },
  });

  function handleDelete(id: string) {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  }

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-10 transition-colors ${
          isDragActive
            ? "border-brand bg-brand/5"
            : "border-border hover:border-brand/50 hover:bg-muted/50"
        }`}
      >
        <input {...getInputProps()} />
        <div className="rounded-full bg-brand/10 p-3">
          <Upload className="size-6 text-brand" />
        </div>
        <div className="text-center">
          <p className="font-medium">
            {isDragActive
              ? "שחרר את הקבצים כאן..."
              : "גרור קבצים לכאן או לחץ להעלאה"}
          </p>
          <p className="text-sm text-muted-foreground">
            PDF, TXT, MD, DOC, DOCX
          </p>
        </div>
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-muted-foreground">
            קבצי ידע ({files.length})
          </h3>
          {files.map((file) => (
            <Card key={file.id} size="sm">
              <CardContent className="flex items-center gap-3">
                <div className="rounded-lg bg-brand/10 p-2">
                  <FileText className="size-4 text-brand" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatFileSize(file.size)}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => handleDelete(file.id)}
                  className="shrink-0 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="size-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
