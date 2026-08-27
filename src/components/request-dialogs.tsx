import { useEffect, useState } from "react";
import {
  Check,
  Clock,
  Printer,
  ShoppingCart,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { PriorityBadge, ReceiptBadge, StatusBadge } from "@/components/status";
import { ReceiptDrop } from "@/components/receipt-drop";
import { useApp } from "@/lib/app-state";
import { currency, dateTime, shortDate } from "@/lib/format";
import { requestTotal, type PurchaseRequest } from "@/lib/types";
import { toast } from "sonner";

export function ApproveDialog({
  request,
  onOpenChange,
}: {
  request: PurchaseRequest | null;
  onOpenChange: (open: boolean) => void;
}) {
  const { setStatus } = useApp();
  const [note, setNote] = useState("");
  useEffect(() => setNote(""), [request?.id]);

  return (
    <Dialog open={!!request} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Approve {request?.poNumber}?</DialogTitle>
          <DialogDescription>
            {request?.title} — estimated {currency(request ? requestTotal(request) : 0)}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <Label htmlFor="approve-note">Note for the team (optional)</Label>
          <Textarea
            id="approve-note"
            rows={3}
            value={note}
            placeholder="Go ahead and order this week."
            onChange={(e) => setNote(e.target.value)}
          />
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            className="bg-success text-success-foreground hover:bg-success/90"
            onClick={() => {
              if (!request) return;
              setStatus(request.id, "Approved", {
                managerNote: note,
                decidedAt: new Date().toISOString(),
                denialReason: undefined,
              });
              toast.success(`${request.poNumber} approved`);
              onOpenChange(false);
            }}
          >
            <ThumbsUp className="mr-1.5 h-4 w-4" /> Approve request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function DenyDialog({
  request,
  onOpenChange,
}: {
  request: PurchaseRequest | null;
  onOpenChange: (open: boolean) => void;
}) {
  const { setStatus } = useApp();
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    setReason("");
    setError("");
  }, [request?.id]);

  return (
    <Dialog open={!!request} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Deny {request?.poNumber}?</DialogTitle>
          <DialogDescription>
            Please tell the requester why so they know what to do next.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <Label htmlFor="deny-reason">Reason for denial (required)</Label>
          <Textarea
            id="deny-reason"
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              if (!request) return;
              if (!reason.trim()) {
                setError("A short reason is required before denying.");
                return;
              }
              setStatus(request.id, "Denied", {
                denialReason: reason.trim(),
                decidedAt: new Date().toISOString(),
              });
              toast.success(`${request.poNumber} denied`);
              onOpenChange(false);
            }}
          >
            <ThumbsDown className="mr-1.5 h-4 w-4" /> Deny request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  destructive,
  onConfirm,
  onOpenChange,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            className={destructive ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" : ""}
            onClick={onConfirm}
          >
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function RequestDetailDialog({
  request,
  onOpenChange,
  onApprove,
  onDeny,
}: {
  request: PurchaseRequest | null;
  onOpenChange: (open: boolean) => void;
  onApprove: (r: PurchaseRequest) => void;
  onDeny: (r: PurchaseRequest) => void;
}) {
  const { setStatus, setReceipt, settings } = useApp();
  if (!request) return null;
  const total = requestTotal(request);

  return (
    <Dialog open={!!request} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto p-0">
        <div className="print-area space-y-6 p-5 sm:p-7">
          <DialogHeader className="space-y-3 text-left">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={request.status} />
              <PriorityBadge priority={request.priority} />
              <ReceiptBadge
                hasReceipt={!!request.receipt}
                needed={request.status === "Purchased" || request.status === "Approved"}
              />
            </div>
            <DialogTitle className="text-2xl">{request.title}</DialogTitle>
            <DialogDescription>
              {request.poNumber} · {settings.companyName}
            </DialogDescription>
          </DialogHeader>

          {request.status === "Pending Approval" ? (
            <div className="no-print flex flex-col gap-3 rounded-xl border border-warning/40 bg-warning/10 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-medium">This request is waiting on a decision.</p>
              <div className="flex gap-2">
                <Button
                  size="lg"
                  className="bg-success text-success-foreground hover:bg-success/90"
                  onClick={() => onApprove(request)}
                >
                  <ThumbsUp className="mr-1.5 h-4 w-4" /> Approve
                </Button>
                <Button size="lg" variant="destructive" onClick={() => onDeny(request)}>
                  <ThumbsDown className="mr-1.5 h-4 w-4" /> Deny
                </Button>
              </div>
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Requester" value={request.requester} />
            <Field label="Department" value={request.department} />
            <Field label="Category" value={request.category} />
            <Field label="Request date" value={shortDate(request.requestDate)} />
            <Field label="Needed by" value={shortDate(request.neededBy)} />
            <Field label="Vendor" value={request.vendor || "—"} />
          </div>

          <div>
            <p className="text-sm font-semibold text-muted-foreground">Business purpose</p>
            <p className="mt-1">{request.purpose || "—"}</p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[520px] text-sm">
              <thead className="bg-muted/60 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold">Item</th>
                  <th className="px-4 py-3 text-right font-semibold">Qty</th>
                  <th className="px-4 py-3 text-right font-semibold">Unit price</th>
                  <th className="px-4 py-3 text-right font-semibold">Line total</th>
                </tr>
              </thead>
              <tbody>
                {request.items.map((i) => (
                  <tr key={i.id} className="border-t border-border">
                    <td className="px-4 py-3">
                      <p className="font-medium">{i.name}</p>
                      {i.description ? (
                        <p className="text-xs text-muted-foreground">{i.description}</p>
                      ) : null}
                    </td>
                    <td className="px-4 py-3 text-right">{i.quantity}</td>
                    <td className="px-4 py-3 text-right">{currency(i.unitPrice)}</td>
                    <td className="px-4 py-3 text-right font-medium">
                      {currency(i.quantity * i.unitPrice)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-border bg-muted/40">
                  <td className="px-4 py-3 font-semibold" colSpan={3}>
                    Estimated grand total
                  </td>
                  <td className="px-4 py-3 text-right text-lg font-semibold">{currency(total)}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          {request.notes ? (
            <div>
              <p className="text-sm font-semibold text-muted-foreground">Notes</p>
              <p className="mt-1">{request.notes}</p>
            </div>
          ) : null}

          {request.status === "Denied" && request.denialReason ? (
            <div className="rounded-xl border border-destructive/35 bg-destructive/10 p-4">
              <p className="font-semibold text-destructive">Denied</p>
              <p className="mt-1 text-sm">{request.denialReason}</p>
            </div>
          ) : null}

          {request.managerNote ? (
            <div className="rounded-xl border border-success/35 bg-success/10 p-4">
              <p className="font-semibold text-success">Manager note</p>
              <p className="mt-1 text-sm">{request.managerNote}</p>
            </div>
          ) : null}

          <div className="no-print">
            <ReceiptDrop
              receipt={request.receipt}
              onChange={(r) => {
                setReceipt(request.id, r);
                toast.success(r ? "Receipt attached" : "Receipt removed");
              }}
              label="Receipt"
            />
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-muted-foreground">Activity</p>
            <ol className="space-y-3">
              {request.activity.map((a) => (
                <li key={a.id} className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold" />
                  <div>
                    <p className="text-sm font-medium">{a.message}</p>
                    <p className="text-xs text-muted-foreground">
                      {a.actor} · {dateTime(a.at)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <Separator />

          <div className="no-print flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => window.print()}>
              <Printer className="mr-1.5 h-4 w-4" /> Print Purchase Order
            </Button>
            {request.status === "Draft" ? (
              <Button
                onClick={() => {
                  setStatus(request.id, "Pending Approval");
                  toast.success("Sent for approval");
                }}
              >
                <Clock className="mr-1.5 h-4 w-4" /> Submit for Approval
              </Button>
            ) : null}
            {request.status === "Approved" ? (
              <Button
                onClick={() => {
                  setStatus(request.id, "Purchased");
                  toast.success("Marked as purchased");
                }}
              >
                <ShoppingCart className="mr-1.5 h-4 w-4" /> Mark as Purchased
              </Button>
            ) : null}
            {request.status === "Purchased" ? (
              <Button
                onClick={() => {
                  setStatus(request.id, "Completed");
                  toast.success("Marked as completed");
                }}
              >
                <Check className="mr-1.5 h-4 w-4" /> Mark as Completed
              </Button>
            ) : null}
            <Button variant="ghost" onClick={() => onOpenChange(false)}>
              <X className="mr-1.5 h-4 w-4" /> Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-muted/50 p-3">
      <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{label}</p>
      <p className="mt-1 font-medium">{value}</p>
    </div>
  );
}
