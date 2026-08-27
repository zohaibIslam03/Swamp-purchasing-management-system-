import { cn } from "@/lib/utils";
import type { Priority, RequestStatus } from "@/lib/types";

const statusStyles: Record<RequestStatus, string> = {
  Draft: "bg-muted text-muted-foreground border-border",
  "Pending Approval": "bg-warning/20 text-warning-foreground border-warning/40",
  Approved: "bg-success/15 text-success border-success/40",
  Denied: "bg-destructive/12 text-destructive border-destructive/35",
  Purchased: "bg-info/15 text-info border-info/35",
  Completed: "bg-primary/12 text-primary border-primary/30",
};

const priorityStyles: Record<Priority, string> = {
  Low: "bg-muted text-muted-foreground border-border",
  Normal: "bg-secondary text-secondary-foreground border-border",
  High: "bg-gold/25 text-gold-foreground border-gold/50",
  Urgent: "bg-destructive/12 text-destructive border-destructive/35",
};

export function StatusBadge({ status, className }: { status: RequestStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold",
        statusStyles[status],
        className,
      )}
    >
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold",
        priorityStyles[priority],
      )}
    >
      {priority}
    </span>
  );
}

export function ReceiptBadge({ hasReceipt, needed }: { hasReceipt: boolean; needed: boolean }) {
  if (hasReceipt)
    return (
      <span className="inline-flex items-center rounded-full border border-success/40 bg-success/15 px-2.5 py-1 text-xs font-semibold text-success">
        Receipt attached
      </span>
    );
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold",
        needed
          ? "border-warning/40 bg-warning/20 text-warning-foreground"
          : "border-border bg-muted text-muted-foreground",
      )}
    >
      {needed ? "Receipt needed" : "No receipt"}
    </span>
  );
}
