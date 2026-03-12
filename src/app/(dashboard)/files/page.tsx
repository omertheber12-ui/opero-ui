"use client";

import { useState, useMemo, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import {
  Search,
  Upload,
  LayoutGrid,
  List,
  FileText,
  Image,
  Table,
  File,
  Trash2,
  X,
  FolderOpen,
} from "lucide-react";
import { format } from "date-fns";
import { he } from "date-fns/locale";
import type { FileItem } from "@/lib/types";
import { mockFiles } from "@/lib/api/mock/files";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const FILE_ICON_MAP: Record<
  FileItem["type"],
  { icon: typeof File; className: string }
> = {
  pdf: { icon: FileText, className: "text-red-400" },
  image: { icon: Image, className: "text-blue-400" },
  document: { icon: FileText, className: "text-muted-foreground" },
  spreadsheet: { icon: Table, className: "text-green-400" },
  other: { icon: File, className: "text-muted-foreground" },
};

function FileIcon({ type }: { type: FileItem["type"] }) {
  const config = FILE_ICON_MAP[type];
  const Icon = config.icon;
  return <Icon className={`size-5 ${config.className}`} />;
}

export default function FilesPage() {
  const [files, setFiles] = useState<FileItem[]>(mockFiles);
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);

  const filtered = useMemo(() => {
    if (!search) return files;
    return files.filter((f) =>
      f.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [files, search]);

  const onDrop = useCallback((accepted: File[]) => {
    const newFiles: FileItem[] = accepted.map((file) => ({
      id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name,
      type: getFileType(file.name),
      size: file.size,
      folder: "העלאות",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));
    setFiles((prev) => [...newFiles, ...prev]);
  }, []);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    noClick: true,
  });

  function handleDelete(id: string) {
    setFiles((prev) => prev.filter((f) => f.id !== id));
    if (selectedFile?.id === id) setSelectedFile(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">קבצים</h1>
          <p className="text-muted-foreground">
            נהל את כל הקבצים והמסמכים שלך
          </p>
        </div>
        <Button onClick={open} className="gap-2">
          <Upload className="size-4" />
          העלה קובץ
        </Button>
      </div>

      <div
        {...getRootProps()}
        className={`rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
          isDragActive
            ? "border-brand bg-brand/5"
            : "border-transparent"
        }`}
      >
        <input {...getInputProps()} />
        {isDragActive && (
          <p className="font-medium text-brand">שחרר את הקבצים כאן...</p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="חפש קבצים..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="ps-9"
          />
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-input p-0.5">
          <Button
            variant={view === "grid" ? "secondary" : "ghost"}
            size="icon-sm"
            onClick={() => setView("grid")}
          >
            <LayoutGrid className="size-4" />
          </Button>
          <Button
            variant={view === "list" ? "secondary" : "ghost"}
            size="icon-sm"
            onClick={() => setView("list")}
          >
            <List className="size-4" />
          </Button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          לא נמצאו קבצים
        </p>
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((file) => (
            <Card
              key={file.id}
              size="sm"
              className="cursor-pointer transition-colors hover:bg-muted/50"
              onClick={() => setSelectedFile(file)}
            >
              <CardContent className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="rounded-lg bg-muted p-2.5">
                    <FileIcon type={file.type} />
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(file.id);
                    }}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 />
                  </Button>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatFileSize(file.size)} ·{" "}
                    {format(new Date(file.updatedAt), "d MMM", { locale: he })}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-1">
          {filtered.map((file) => (
            <div
              key={file.id}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-muted/50"
              onClick={() => setSelectedFile(file)}
            >
              <FileIcon type={file.type} />
              <span className="flex-1 truncate text-sm font-medium">
                {file.name}
              </span>
              <span className="hidden text-xs text-muted-foreground sm:inline">
                {file.folder}
              </span>
              <span className="text-xs text-muted-foreground">
                {formatFileSize(file.size)}
              </span>
              <span className="hidden text-xs text-muted-foreground md:inline">
                {format(new Date(file.updatedAt), "d MMM yyyy", {
                  locale: he,
                })}
              </span>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(file.id);
                }}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 />
              </Button>
            </div>
          ))}
        </div>
      )}

      <Sheet open={!!selectedFile} onOpenChange={(open) => !open && setSelectedFile(null)}>
        <SheetContent side="left" className="w-full sm:max-w-md">
          {selectedFile && (
            <>
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <FileIcon type={selectedFile.type} />
                  <span className="truncate">{selectedFile.name}</span>
                </SheetTitle>
                <SheetDescription>תצוגה מקדימה של קובץ</SheetDescription>
              </SheetHeader>

              <div className="flex-1 space-y-4 px-4">
                <div className="flex aspect-video items-center justify-center rounded-lg bg-muted">
                  <div className="text-center">
                    <FileIcon type={selectedFile.type} />
                    <p className="mt-2 text-xs text-muted-foreground">
                      תצוגה מקדימה לא זמינה
                    </p>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  {[
                    ["שם", selectedFile.name],
                    ["סוג", selectedFile.type.toUpperCase()],
                    ["גודל", formatFileSize(selectedFile.size)],
                    ["תיקייה", selectedFile.folder],
                    [
                      "נוצר",
                      format(new Date(selectedFile.createdAt), "d MMMM yyyy", {
                        locale: he,
                      }),
                    ],
                    [
                      "עודכן",
                      format(new Date(selectedFile.updatedAt), "d MMMM yyyy", {
                        locale: he,
                      }),
                    ],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-muted-foreground">{label}</span>
                      <span className="max-w-[60%] truncate font-medium">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                <Separator />

                <div className="flex gap-2">
                  <Button
                    variant="destructive"
                    size="sm"
                    className="gap-2"
                    onClick={() => handleDelete(selectedFile.id)}
                  >
                    <Trash2 className="size-3.5" />
                    מחק
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function getFileType(
  name: string
): FileItem["type"] {
  const ext = name.split(".").pop()?.toLowerCase();
  if (ext === "pdf") return "pdf";
  if (["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(ext ?? ""))
    return "image";
  if (["doc", "docx", "txt", "md"].includes(ext ?? "")) return "document";
  if (["xls", "xlsx", "csv"].includes(ext ?? "")) return "spreadsheet";
  return "other";
}
