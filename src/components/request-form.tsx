import { useState } from "react";
import { Plus, Save, Send, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ReceiptDrop } from "@/components/receipt-drop";
import { useApp } from "@/lib/app-state";
import { currency, uid } from "@/lib/format";
import {
  CATEGORIES,
  DEPARTMENTS,
  PRIORITIES,
  type Category,
  type Department,
  type LineItem,
  type Priority,
  type PurchaseRequest,
  type ReceiptFile,
} from "@/lib/types";

export type RequestDraft = {
  title: string;
  requester: string;
  department: Department;
  category: Category;
  priority: Priority;
  neededBy: string;
  vendor: string;
  purpose: string;
  notes: string;
  items: LineItem[];
  receipt: ReceiptFile | null;
};

export const emptyDraft = (): RequestDraft => ({
  title: "",
  requester: "",
  department: "Gift Shop",
  category: "Apparel",
  priority: "Normal",
  neededBy: "",
  vendor: "",
  purpose: "",
  notes: "",
  items: [{ id: uid(), name: "", description: "", quantity: 1, unitPrice: 0 }],
  receipt: null,
});

export const draftFromRequest = (r: PurchaseRequest): RequestDraft => ({
  title: r.title,
  requester: r.requester,
  department: r.department,
  category: r.category,
  priority: r.priority,
  neededBy: r.neededBy,
  vendor: r.vendor,
  purpose: r.purpose,
  notes: r.notes,
  items: r.items.map((i) => ({ ...i })),
  receipt: r.receipt ?? null,
});

function Section({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="card-surface p-5 sm:p-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      {hint ? <p className="mt-1 text-sm text-muted-foreground">{hint}</p> : null}
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function RequestForm({
  draft,
  setDraft,
  onSaveDraft,
  onSubmit,
  onCancel,
  submitLabel = "Submit for Approval",
}: {
  draft: RequestDraft;
  setDraft: (d: RequestDraft) => void;
  onSaveDraft: () => void;
  onSubmit: () => void;
  onCancel: () => void;
  submitLabel?: string;
}) {
  const { vendors, team } = useApp();
  const [errors, setErrors] = useState<string[]>([]);

  const total = draft.items.reduce((s, i) => s + i.quantity * i.unitPrice, 0);
  const set = <K extends keyof RequestDraft>(key: K, value: RequestDraft[K]) =>
    setDraft({ ...draft, [key]: value });

  const setItem = (id: string, patch: Partial<LineItem>) =>
    setDraft({ ...draft, items: draft.items.map((i) => (i.id === id ? { ...i, ...patch } : i)) });

  const validate = (needsItems: boolean) => {
    const e: string[] = [];
    if (!draft.title.trim()) e.push("Add a short title so managers know what this is for.");
    if (!draft.requester.trim()) e.push("Choose who is making the request.");
    if (needsItems) {
      if (!draft.neededBy) e.push("Pick the date you need these items by.");
      if (!draft.purpose.trim()) e.push("Explain briefly why this purchase is needed.");
      const valid = draft.items.filter((i) => i.name.trim() && i.quantity > 0);
      if (valid.length === 0) e.push("Add at least one item with a name and a quantity.");
    }
    setErrors(e);
    return e.length === 0;
  };

  return (
    <div className="space-y-5">
      <Section title="Request details" hint="Tell us what you need and who it is for.">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="title">Request title</Label>
            <Input
              id="title"
              className="h-11"
              value={draft.title}
              placeholder="Gift shop t-shirt restock"
              onChange={(e) => set("title", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="requester">Requester</Label>
            <Select value={draft.requester} onValueChange={(v) => set("requester", v)}>
              <SelectTrigger id="requester" className="h-11 w-full">
                <SelectValue placeholder="Choose a person" />
              </SelectTrigger>
              <SelectContent>
                {team
                  .filter((m) => m.active)
                  .map((m) => (
                    <SelectItem key={m.id} value={m.name}>
                      {m.name}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="department">Department</Label>
            <Select
              value={draft.department}
              onValueChange={(v) => set("department", v as Department)}
            >
              <SelectTrigger id="department" className="h-11 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DEPARTMENTS.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={draft.category} onValueChange={(v) => set("category", v as Category)}>
              <SelectTrigger id="category" className="h-11 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="priority">Priority</Label>
            <Select value={draft.priority} onValueChange={(v) => set("priority", v as Priority)}>
              <SelectTrigger id="priority" className="h-11 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PRIORITIES.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="neededBy">Needed by</Label>
            <Input
              id="neededBy"
              type="date"
              className="h-11"
              value={draft.neededBy}
              onChange={(e) => set("neededBy", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="vendor">Preferred vendor</Label>
            <Select value={draft.vendor} onValueChange={(v) => set("vendor", v)}>
              <SelectTrigger id="vendor" className="h-11 w-full">
                <SelectValue placeholder="Choose a vendor" />
              </SelectTrigger>
              <SelectContent>
                {vendors
                  .filter((v) => v.active)
                  .map((v) => (
                    <SelectItem key={v.id} value={v.name}>
                      {v.name}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="purpose">Why is this needed?</Label>
            <Textarea
              id="purpose"
              rows={3}
              value={draft.purpose}
              placeholder="We are almost out of adult sizes before the holiday weekend."
              onChange={(e) => set("purpose", e.target.value)}
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="notes">Additional notes (optional)</Label>
            <Textarea
              id="notes"
              rows={2}
              value={draft.notes}
              onChange={(e) => set("notes", e.target.value)}
            />
          </div>
        </div>
      </Section>

      <Section title="Items to purchase" hint="Line totals and the grand total add up for you.">
        <div className="space-y-4">
          {draft.items.map((item, idx) => (
            <div key={item.id} className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-semibold text-muted-foreground">Item {idx + 1}</p>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={draft.items.length === 1}
                  onClick={() =>
                    setDraft({ ...draft, items: draft.items.filter((i) => i.id !== item.id) })
                  }
                >
                  <Trash2 className="mr-1.5 h-4 w-4" /> Remove
                </Button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
                <div className="space-y-1.5 lg:col-span-4">
                  <Label htmlFor={`n-${item.id}`}>Item name</Label>
                  <Input
                    id={`n-${item.id}`}
                    className="h-11"
                    value={item.name}
                    onChange={(e) => setItem(item.id, { name: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5 lg:col-span-4">
                  <Label htmlFor={`d-${item.id}`}>Description</Label>
                  <Input
                    id={`d-${item.id}`}
                    className="h-11"
                    value={item.description}
                    onChange={(e) => setItem(item.id, { description: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5 lg:col-span-1">
                  <Label htmlFor={`q-${item.id}`}>Qty</Label>
                  <Input
                    id={`q-${item.id}`}
                    type="number"
                    min={1}
                    className="h-11"
                    value={item.quantity}
                    onChange={(e) => setItem(item.id, { quantity: Number(e.target.value) || 0 })}
                  />
                </div>
                <div className="space-y-1.5 lg:col-span-2">
                  <Label htmlFor={`p-${item.id}`}>Unit price</Label>
                  <Input
                    id={`p-${item.id}`}
                    type="number"
                    min={0}
                    step="0.01"
                    className="h-11"
                    value={item.unitPrice}
                    onChange={(e) => setItem(item.id, { unitPrice: Number(e.target.value) || 0 })}
                  />
                </div>
                <div className="space-y-1.5 lg:col-span-1">
                  <Label>Total</Label>
                  <p className="flex h-11 items-center font-semibold">
                    {currency(item.quantity * item.unitPrice)}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                setDraft({
                  ...draft,
                  items: [
                    ...draft.items,
                    { id: uid(), name: "", description: "", quantity: 1, unitPrice: 0 },
                  ],
                })
              }
            >
              <Plus className="mr-1.5 h-4 w-4" /> Add another item
            </Button>
            <div className="rounded-xl bg-primary px-5 py-3 text-primary-foreground">
              <span className="text-sm opacity-80">Estimated total</span>{" "}
              <span className="ml-2 text-xl font-semibold">{currency(total)}</span>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Receipt or quote" hint="Attach a photo or PDF if you already have one.">
        <ReceiptDrop receipt={draft.receipt} onChange={(r) => set("receipt", r)} label="" />
      </Section>

      {errors.length > 0 ? (
        <div role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 p-4">
          <p className="font-semibold text-destructive">Please check the following:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-destructive">
            {errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" size="lg" onClick={onCancel}>
          <X className="mr-1.5 h-4 w-4" /> Cancel
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => validate(false) && onSaveDraft()}
        >
          <Save className="mr-1.5 h-4 w-4" /> Save as Draft
        </Button>
        <Button type="button" size="lg" onClick={() => validate(true) && onSubmit()}>
          <Send className="mr-1.5 h-4 w-4" /> {submitLabel}
        </Button>
      </div>
    </div>
  );
}
