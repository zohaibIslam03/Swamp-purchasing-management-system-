import { useRef, useState } from "react";
import { FileText, ImageIcon, Paperclip, Trash2, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ReceiptFile } from "@/lib/types";

export function ReceiptDrop({
  receipt,
  onChange,
  label = "Receipt or quote (optional)",
}: {
  receipt: ReceiptFile | null | undefined;
  onChange: (r: ReceiptFile | null) => void;
  label?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const take = (file?: File | null) => {
    if (!file) return;
    const isImage = file.type.startsWith("image/");
    onChange({
      name: file.name,
      size: file.size,
      type: file.type,
      previewUrl: isImage ? URL.createObjectURL(file) : undefined,
    });
  };

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold">{label}</p>
      {receipt ? (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-muted/50 p-3">
          {receipt.previewUrl ? (
            <img
              src={receipt.previewUrl}
              alt={receipt.name}
              className="h-16 w-16 rounded-lg object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-card text-muted-foreground">
              {receipt.type.startsWith("image/") ? (
                <ImageIcon className="h-6 w-6" />
              ) : (
                <FileText className="h-6 w-6" />
              )}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{receipt.name}</p>
            <p className="text-xs text-muted-foreground">
              {receipt.size ? `${Math.max(1, Math.round(receipt.size / 1024))} KB` : "Attached"}
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={() => onChange(null)}>
            <Trash2 className="mr-1.5 h-4 w-4" /> Remove
          </Button>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            take(e.dataTransfer.files?.[0]);
          }}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          role="button"
          tabIndex={0}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-6 text-center transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
            dragging ? "border-primary bg-primary/5" : "border-border bg-muted/40 hover:bg-muted",
          )}
        >
          <UploadCloud className="h-7 w-7 text-muted-foreground" />
          <p className="text-sm font-medium">Drag a photo or PDF here, or tap to choose</p>
          <p className="text-xs text-muted-foreground">
            <Paperclip className="mr-1 inline h-3 w-3" />
            Preview only for this demo
          </p>
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*,application/pdf"
        className="hidden"
        onChange={(e) => take(e.target.files?.[0])}
      />
    </div>
  );
}
