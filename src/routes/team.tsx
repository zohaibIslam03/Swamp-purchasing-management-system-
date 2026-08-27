import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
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
import { DEPARTMENTS, type Department, type TeamMember } from "@/lib/types";
import { toast } from "sonner";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — Swamp Purchasing" },
      {
        name: "description",
        content: "Employees, managers, and administrators who submit and approve purchases.",
      },
      { property: "og:title", content: "Team" },
      { property: "og:description", content: "Manage who can submit and approve purchases." },
    ],
  }),
  component: TeamPage,
});

const ROLES: TeamMember["role"][] = ["Employee", "Manager", "Administrator"];

const blank = (): TeamMember => ({
  id: uid(),
  name: "",
  email: "",
  role: "Employee",
  department: "Gift Shop",
  active: true,
});

function TeamPage() {
  const { team, addMember, updateMember, deleteMember } = useApp();
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleting, setDeleting] = useState<TeamMember | null>(null);

  const save = () => {
    if (!editing) return;
    if (!editing.name.trim() || !editing.email.trim()) {
      toast.error("Please add a name and an email address.");
      return;
    }
    if (isNew) addMember(editing);
    else updateMember(editing.id, editing);
    toast.success(isNew ? "Team member added" : "Team member updated");
    setEditing(null);
  };

  return (
    <AppShell
      title="Team"
      description="Who can submit requests and who can approve them."
      actions={
        <Button
          size="lg"
          onClick={() => {
            setEditing(blank());
            setIsNew(true);
          }}
        >
          <Plus className="mr-1.5 h-5 w-5" /> Add Team Member
        </Button>
      }
    >
      <div className="card-surface hidden overflow-x-auto lg:block">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Email</th>
              <th className="px-4 py-3 font-semibold">Role</th>
              <th className="px-4 py-3 font-semibold">Department</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {team.map((m) => (
              <tr key={m.id} className="border-t border-border hover:bg-muted/40">
                <td className="px-4 py-4 font-semibold">{m.name}</td>
                <td className="px-4 py-4">{m.email}</td>
                <td className="px-4 py-4">{m.role}</td>
                <td className="px-4 py-4">{m.department}</td>
                <td className="px-4 py-4">
                  <span
                    className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                      m.active
                        ? "border-success/40 bg-success/15 text-success"
                        : "border-border bg-muted text-muted-foreground"
                    }`}
                  >
                    {m.active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex justify-end gap-1">
                    <Button
                      size="icon"
                      variant="ghost"
                      aria-label={`Edit ${m.name}`}
                      onClick={() => {
                        setEditing({ ...m });
                        setIsNew(false);
                      }}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      aria-label={`Delete ${m.name}`}
                      onClick={() => setDeleting(m)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
        {team.map((m) => (
          <article key={m.id} className="card-surface p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-lg font-semibold">{m.name}</p>
                <p className="text-sm break-all text-muted-foreground">{m.email}</p>
              </div>
              <span
                className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                  m.active
                    ? "border-success/40 bg-success/15 text-success"
                    : "border-border bg-muted text-muted-foreground"
                }`}
              >
                {m.active ? "Active" : "Inactive"}
              </span>
            </div>
            <p className="mt-2 text-sm">
              {m.role} · {m.department}
            </p>
            <div className="mt-4 flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setEditing({ ...m });
                  setIsNew(false);
                }}
              >
                Edit
              </Button>
              <Button variant="ghost" className="flex-1" onClick={() => setDeleting(m)}>
                Delete
              </Button>
            </div>
          </article>
        ))}
      </div>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{isNew ? "Add team member" : "Edit team member"}</DialogTitle>
            <DialogDescription>Changes stay for this session only.</DialogDescription>
          </DialogHeader>
          {editing ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Name</Label>
                <Input
                  className="h-11"
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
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
              <div className="space-y-1.5">
                <Label>Role</Label>
                <Select
                  value={editing.role}
                  onValueChange={(v) => setEditing({ ...editing, role: v as TeamMember["role"] })}
                >
                  <SelectTrigger className="h-11 w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLES.map((r) => (
                      <SelectItem key={r} value={r}>
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Department</Label>
                <Select
                  value={editing.department}
                  onValueChange={(v) => setEditing({ ...editing, department: v as Department })}
                >
                  <SelectTrigger className="h-11 w-full">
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
              <label className="flex items-center gap-3 sm:col-span-2">
                <Switch
                  checked={editing.active}
                  onCheckedChange={(v) => setEditing({ ...editing, active: v })}
                />
                <span className="text-sm font-medium">Active</span>
              </label>
            </div>
          ) : null}
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button onClick={save}>Save member</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={!!deleting}
        title={`Remove ${deleting?.name}?`}
        description="This removes the person from the team list."
        confirmLabel="Remove member"
        destructive
        onOpenChange={(o) => !o && setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            deleteMember(deleting.id);
            toast.success("Team member removed");
          }
          setDeleting(null);
        }}
      />
    </AppShell>
  );
}
