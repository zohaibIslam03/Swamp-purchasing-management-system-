import { useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Pencil, Plus, Search, ShoppingCart, Trash2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ConfirmDialog } from "@/components/request-dialogs";
import { useApp } from "@/lib/app-state";
import { currency, uid } from "@/lib/format";
import { CATEGORIES, type Category, type InventoryItem } from "@/lib/types";
import { toast } from "sonner";

export const Route = createFileRoute("/inventory")({
  head: () => ({
    meta: [
      { title: "Inventory — Swamp Purchasing" },
      {
        name: "description",
        content: "Gift shop and operations stock levels with low-stock alerts and reorder actions.",
      },
      { property: "og:title", content: "Inventory" },
      { property: "og:description", content: "Track stock on hand and reorder levels." },
    ],
  }),
  component: InventoryPage,
});

const blank = (): InventoryItem => ({
  id: uid(),
  name: "",
  sku: "",
  category: "Apparel",
  location: "",
  quantity: 0,
  reorderLevel: 0,
  unitCost: 0,
  vendor: "",
});

function InventoryPage() {
  const { inventory, vendors, addInventory, updateInventory, deleteInventory } = useApp();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("all");
  const [lowOnly, setLowOnly] = useState(false);
  const [editing, setEditing] = useState<InventoryItem | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleting, setDeleting] = useState<InventoryItem | null>(null);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return inventory.filter((i) => {
      if (category !== "all" && i.category !== category) return false;
      if (lowOnly && i.quantity > i.reorderLevel) return false;
      if (!term) return true;
      return `${i.name} ${i.sku} ${i.location} ${i.vendor}`.toLowerCase().includes(term);
    });
  }, [inventory, q, category, lowOnly]);

  const openNew = () => {
    setEditing(blank());
    setIsNew(true);
  };

  const save = () => {
    if (!editing) return;
    if (!editing.name.trim() || !editing.sku.trim()) {
      toast.error("Please add a product name and SKU.");
      return;
    }
    if (isNew) addInventory(editing);
    else updateInventory(editing.id, editing);
    toast.success(isNew ? "Item added" : "Item updated");
    setEditing(null);
  };

  return (
    <AppShell
      title="Inventory"
      description="What is on the shelf right now across the gift shop, boats, and buses."
      actions={
        <Button size="lg" onClick={openNew}>
          <Plus className="mr-1.5 h-5 w-5" /> Add Item
        </Button>
      }
    >
      <div className="card-surface flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-end">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="h-12 pl-11 text-base"
            placeholder="Search products, SKU, location, or vendor"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search inventory"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="inv-cat">Category</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger id="inv-cat" className="h-11 w-full lg:w-52">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <label className="flex h-11 items-center gap-2 rounded-xl border border-border px-4">
          <Checkbox checked={lowOnly} onCheckedChange={(v) => setLowOnly(Boolean(v))} />
          <span className="text-sm font-medium">Low stock only</span>
        </label>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        Showing {filtered.length} of {inventory.length} items
      </p>

      {filtered.length === 0 ? (
        <div className="card-surface mt-4 p-10 text-center">
          <p className="text-lg font-semibold">Nothing matches that search</p>
          <p className="mt-1 text-muted-foreground">Try a different word or clear the filters.</p>
        </div>
      ) : (
        <>
          <div className="card-surface mt-4 hidden overflow-x-auto lg:block">
            <table className="w-full text-sm">
              <thead className="bg-muted/60 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold">Product</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Location</th>
                  <th className="px-4 py-3 text-right font-semibold">On hand</th>
                  <th className="px-4 py-3 text-right font-semibold">Reorder at</th>
                  <th className="px-4 py-3 text-right font-semibold">Unit cost</th>
                  <th className="px-4 py-3 font-semibold">Vendor</th>
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((i) => {
                  const low = i.quantity <= i.reorderLevel;
                  return (
                    <tr key={i.id} className="border-t border-border hover:bg-muted/40">
                      <td className="px-4 py-4">
                        <p className="font-semibold">{i.name}</p>
                        <p className="text-xs text-muted-foreground">{i.sku}</p>
                        {low ? (
                          <span className="mt-1 inline-flex rounded-full border border-warning/40 bg-warning/20 px-2 py-0.5 text-xs font-semibold text-warning-foreground">
                            Low stock
                          </span>
                        ) : null}
                      </td>
                      <td className="px-4 py-4">{i.category}</td>
                      <td className="px-4 py-4">{i.location}</td>
                      <td className="px-4 py-4 text-right font-semibold">{i.quantity}</td>
                      <td className="px-4 py-4 text-right">{i.reorderLevel}</td>
                      <td className="px-4 py-4 text-right">{currency(i.unitCost)}</td>
                      <td className="px-4 py-4">{i.vendor}</td>
                      <td className="px-4 py-4">
                        <div className="flex justify-end gap-1">
                          {low ? (
                            <Button
                              size="sm"
                              onClick={() => navigate({ to: "/requests/new", search: { item: i.id } })}
                            >
                              <ShoppingCart className="mr-1.5 h-4 w-4" /> Request
                            </Button>
                          ) : null}
                          <Button
                            size="icon"
                            variant="ghost"
                            aria-label={`Edit ${i.name}`}
                            onClick={() => {
                              setEditing({ ...i });
                              setIsNew(false);
                            }}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            aria-label={`Delete ${i.name}`}
                            onClick={() => setDeleting(i)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-4 space-y-4 lg:hidden">
            {filtered.map((i) => {
              const low = i.quantity <= i.reorderLevel;
              return (
                <article key={i.id} className="card-surface p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-lg font-semibold">{i.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {i.sku} · {i.category}
                      </p>
                    </div>
                    {low ? (
                      <span className="rounded-full border border-warning/40 bg-warning/20 px-2 py-1 text-xs font-semibold text-warning-foreground">
                        Low stock
                      </span>
                    ) : null}
                  </div>
                  <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="text-xs text-muted-foreground">On hand</dt>
                      <dd className="font-semibold">{i.quantity}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">Reorder at</dt>
                      <dd className="font-semibold">{i.reorderLevel}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">Unit cost</dt>
                      <dd className="font-semibold">{currency(i.unitCost)}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">Location</dt>
                      <dd className="font-semibold">{i.location}</dd>
                    </div>
                  </dl>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {low ? (
                      <Button
                        className="flex-1"
                        onClick={() => navigate({ to: "/requests/new", search: { item: i.id } })}
                      >
                        Create request
                      </Button>
                    ) : null}
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => {
                        setEditing({ ...i });
                        setIsNew(false);
                      }}
                    >
                      Edit
                    </Button>
                    <Button variant="ghost" className="flex-1" onClick={() => setDeleting(i)}>
                      Delete
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>{isNew ? "Add inventory item" : "Edit inventory item"}</DialogTitle>
            <DialogDescription>Changes stay for this session only.</DialogDescription>
          </DialogHeader>
          {editing ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Product name" className="sm:col-span-2">
                <Input
                  className="h-11"
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                />
              </Field>
              <Field label="SKU">
                <Input
                  className="h-11"
                  value={editing.sku}
                  onChange={(e) => setEditing({ ...editing, sku: e.target.value })}
                />
              </Field>
              <Field label="Category">
                <Select
                  value={editing.category}
                  onValueChange={(v) => setEditing({ ...editing, category: v as Category })}
                >
                  <SelectTrigger className="h-11 w-full">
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
              </Field>
              <Field label="Location">
                <Input
                  className="h-11"
                  value={editing.location}
                  onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                />
              </Field>
              <Field label="Preferred vendor">
                <Select
                  value={editing.vendor}
                  onValueChange={(v) => setEditing({ ...editing, vendor: v })}
                >
                  <SelectTrigger className="h-11 w-full">
                    <SelectValue placeholder="Choose a vendor" />
                  </SelectTrigger>
                  <SelectContent>
                    {vendors.map((v) => (
                      <SelectItem key={v.id} value={v.name}>
                        {v.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Quantity on hand">
                <Input
                  type="number"
                  className="h-11"
                  value={editing.quantity}
                  onChange={(e) => setEditing({ ...editing, quantity: Number(e.target.value) || 0 })}
                />
              </Field>
              <Field label="Reorder level">
                <Input
                  type="number"
                  className="h-11"
                  value={editing.reorderLevel}
                  onChange={(e) =>
                    setEditing({ ...editing, reorderLevel: Number(e.target.value) || 0 })
                  }
                />
              </Field>
              <Field label="Unit cost">
                <Input
                  type="number"
                  step="0.01"
                  className="h-11"
                  value={editing.unitCost}
                  onChange={(e) => setEditing({ ...editing, unitCost: Number(e.target.value) || 0 })}
                />
              </Field>
            </div>
          ) : null}
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button onClick={save}>Save item</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!deleting}
        title={`Delete ${deleting?.name}?`}
        description="This removes the item from the inventory list."
        confirmLabel="Delete item"
        destructive
        onOpenChange={(o) => !o && setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            deleteInventory(deleting.id);
            toast.success("Item deleted");
          }
          setDeleting(null);
        }}
      />
    </AppShell>
  );
}

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <Label>{label}</Label>
      {children}
    </div>
  );
}
