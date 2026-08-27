import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Pencil, Phone, Plus, Search, Trash2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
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
import { uid } from "@/lib/format";
import { CATEGORIES, type Category, type Vendor } from "@/lib/types";
import { toast } from "sonner";

export const Route = createFileRoute("/vendors")({
  head: () => ({
    meta: [
      { title: "Vendors — Swamp Purchasing" },
      {
        name: "description",
        content: "Suppliers for apparel, souvenirs, snacks, boat parts, and bus safety gear.",
      },
      { property: "og:title", content: "Vendors" },
      { property: "og:description", content: "Manage the suppliers your crew orders from." },
    ],
  }),
  component: VendorsPage,
});

const blank = (): Vendor => ({
  id: uid(),
  name: "",
  contact: "",
  phone: "",
  email: "",
  categories: [],
  address: "",
  notes: "",
  active: true,
});

function VendorsPage() {
  const { vendors, addVendor, updateVendor, deleteVendor } = useApp();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [editing, setEditing] = useState<Vendor | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [viewing, setViewing] = useState<Vendor | null>(null);
  const [deleting, setDeleting] = useState<Vendor | null>(null);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return vendors.filter((v) => {
      if (status === "active" && !v.active) return false;
      if (status === "inactive" && v.active) return false;
      if (category !== "all" && !v.categories.includes(category as Category)) return false;
      if (!term) return true;
      return `${v.name} ${v.contact} ${v.email} ${v.phone} ${v.address}`
        .toLowerCase()
        .includes(term);
    });
  }, [vendors, q, status, category]);

  const save = () => {
    if (!editing) return;
    if (!editing.name.trim()) {
      toast.error("Please add a vendor name.");
      return;
    }
    if (isNew) addVendor(editing);
    else updateVendor(editing.id, editing);
    toast.success(isNew ? "Vendor added" : "Vendor updated");
    setEditing(null);
  };

  return (
    <AppShell
      title="Vendors"
      description="Who the crew orders from, and how to reach them."
      actions={
        <Button
          size="lg"
          onClick={() => {
            setEditing(blank());
            setIsNew(true);
          }}
        >
          <Plus className="mr-1.5 h-5 w-5" /> Add Vendor
        </Button>
      }
    >
      <div className="card-surface flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-end">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="h-12 pl-11 text-base"
            placeholder="Search vendors by name, contact, or email"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search vendors"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="ven-status">Status</Label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger id="ven-status" className="h-11 w-full lg:w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All vendors</SelectItem>
              <SelectItem value="active">Active only</SelectItem>
              <SelectItem value="inactive">Inactive only</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="ven-cat">Supplies</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger id="ven-cat" className="h-11 w-full lg:w-52">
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
      </div>

      {filtered.length === 0 ? (
        <div className="card-surface mt-4 p-10 text-center">
          <p className="text-lg font-semibold">No vendors match your search</p>
          <p className="mt-1 text-muted-foreground">Try another word or add a new vendor.</p>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((v) => (
            <article key={v.id} className="card-surface flex flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">{v.name}</h2>
                  <p className="text-sm text-muted-foreground">{v.contact}</p>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                    v.active
                      ? "border-success/40 bg-success/15 text-success"
                      : "border-border bg-muted text-muted-foreground"
                  }`}
                >
                  {v.active ? "Active" : "Inactive"}
                </span>
              </div>
              <div className="mt-3 space-y-1.5 text-sm">
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" /> {v.phone}
                </p>
                <p className="flex items-center gap-2 break-all">
                  <Mail className="h-4 w-4 shrink-0 text-muted-foreground" /> {v.email}
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" /> {v.address}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {v.categories.map((c) => (
                  <span
                    key={c}
                    className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {c}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2 pt-2">
                <Button variant="outline" className="flex-1" onClick={() => setViewing(v)}>
                  View
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Edit ${v.name}`}
                  onClick={() => {
                    setEditing({ ...v });
                    setIsNew(false);
                  }}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Delete ${v.name}`}
                  onClick={() => setDeleting(v)}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}

      <Dialog open={!!viewing} onOpenChange={(o) => !o && setViewing(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{viewing?.name}</DialogTitle>
            <DialogDescription>{viewing?.contact}</DialogDescription>
          </DialogHeader>
          <div className="space-y-2 text-sm">
            <p>
              <span className="font-semibold">Phone:</span> {viewing?.phone}
            </p>
            <p className="break-all">
              <span className="font-semibold">Email:</span> {viewing?.email}
            </p>
            <p>
              <span className="font-semibold">Address:</span> {viewing?.address}
            </p>
            <p>
              <span className="font-semibold">Supplies:</span>{" "}
              {viewing?.categories.join(", ") || "—"}
            </p>
            <p>
              <span className="font-semibold">Notes:</span> {viewing?.notes || "—"}
            </p>
          </div>
          <DialogFooter>
            <Button onClick={() => setViewing(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>{isNew ? "Add vendor" : "Edit vendor"}</DialogTitle>
            <DialogDescription>Changes stay for this session only.</DialogDescription>
          </DialogHeader>
          {editing ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Vendor name</Label>
                <Input
                  className="h-11"
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Contact person</Label>
                <Input
                  className="h-11"
                  value={editing.contact}
                  onChange={(e) => setEditing({ ...editing, contact: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Phone</Label>
                <Input
                  className="h-11"
                  value={editing.phone}
                  onChange={(e) => setEditing({ ...editing, phone: e.target.value })}
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  className="h-11"
                  value={editing.email}
                  onChange={(e) => setEditing({ ...editing, email: e.target.value })}
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Address</Label>
                <Input
                  className="h-11"
                  value={editing.address}
                  onChange={(e) => setEditing({ ...editing, address: e.target.value })}
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label>Categories supplied</Label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {CATEGORIES.map((c) => (
                    <label key={c} className="flex items-center gap-2 text-sm">
                      <Checkbox
                        checked={editing.categories.includes(c)}
                        onCheckedChange={(v) =>
                          setEditing({
                            ...editing,
                            categories: v
                              ? [...editing.categories, c]
                              : editing.categories.filter((x) => x !== c),
                          })
                        }
                      />
                      {c}
                    </label>
                  ))}
                </div>
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Notes</Label>
                <Textarea
                  rows={2}
                  value={editing.notes}
                  onChange={(e) => setEditing({ ...editing, notes: e.target.value })}
                />
              </div>
              <label className="flex items-center gap-3 sm:col-span-2">
                <Switch
                  checked={editing.active}
                  onCheckedChange={(v) => setEditing({ ...editing, active: v })}
                />
                <span className="text-sm font-medium">Active vendor</span>
              </label>
            </div>
          ) : null}
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button onClick={save}>Save vendor</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!deleting}
        title={`Delete ${deleting?.name}?`}
        description="This removes the vendor from the list."
        confirmLabel="Delete vendor"
        destructive
        onOpenChange={(o) => !o && setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            deleteVendor(deleting.id);
            toast.success("Vendor deleted");
          }
          setDeleting(null);
        }}
      />
    </AppShell>
  );
}
