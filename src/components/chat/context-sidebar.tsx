import {
  FileText,
  FileImage,
  FileSpreadsheet,
  FileCode,
  File,
  MessageSquareText,
  FolderOpen,
  Zap,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { ChatContext } from "@/lib/types";

interface ContextSidebarProps {
  context: ChatContext;
  onQuickAction?: (action: string) => void;
}

const FILE_TYPE_ICONS: Record<string, typeof File> = {
  config: FileCode,
  identity: FileText,
  profile: FileText,
  document: FileText,
  image: FileImage,
  spreadsheet: FileSpreadsheet,
};

function getFileIcon(type: string) {
  return FILE_TYPE_ICONS[type] ?? File;
}

export function ChatContextSidebar({
  context,
  onQuickAction,
}: ContextSidebarProps) {
  return (
    <ScrollArea className="h-full w-80 shrink-0 border-e bg-background">
      <div className="flex flex-col gap-4 p-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <MessageSquareText size={16} className="text-brand" />
              סיכום שיחה
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {context.summary}
            </p>
          </CardContent>
        </Card>

        <Separator />

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <FolderOpen size={16} className="text-brand" />
              קבצים קשורים
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-2">
              {context.relatedFiles.map((file) => {
                const Icon = getFileIcon(file.type);
                return (
                  <li key={file.name}>
                    <button className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-start text-sm transition-colors hover:bg-muted">
                      <Icon size={14} className="shrink-0 text-muted-foreground" />
                      <span className="truncate">{file.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>

        <Separator />

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Zap size={16} className="text-brand" />
              פעולות מהירות
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2">
              {context.quickActions.map((action) => (
                <Button
                  key={action}
                  variant="outline"
                  size="sm"
                  className="w-full justify-start text-start"
                  onClick={() => onQuickAction?.(action)}
                >
                  {action}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  );
}
