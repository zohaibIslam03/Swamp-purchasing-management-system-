import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ImagePlus, Trash2 } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GatorMark } from "@/components/brand";
import { useApp } from "@/lib/app-state";
import { toast } from "sonner";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — Swamp Purchasing" },
      {
        name: "description",
        content: "Company name, logo, currency, approval manager, and PO numbering preferences.",
      },
      { property: "og:title", content: "Settings" },
      { property: "og:description", content: "Company and purchasing preferences." },
    ],
  }),
  component: SettingsPage,
});

function Card({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="card-surface p-5 sm:p-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function SettingsPage() {
  const { settings, updateSettings, team } = useApp();
  const fileRef = useRef<HTMLInputElement>(null);

  const managers = team.filter((m) => m.role !== "Employee" && m.active);

  return (
    <AppShell title="Settings" description="Preferences for how purchasing works here.">
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Company">
          <div className="space-y-1.5">
            <Label htmlFor="company">Company name</Label>
            <Input
              id="company"
              className="h-11"
              value={settings.companyName}
              onChange={(e) => updateSettings({ companyName: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label>Company logo</Label>
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border border-border bg-muted/40 text-primary">
                {settings.logoPreview ? (
                  <img
                    src={settings.logoPreview}
                    alt="Company logo preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <GatorMark className="h-12 w-12" />
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" onClick={() => fileRef.current?.click()}>
                  <ImagePlus className="mr-1.5 h-4 w-4" /> Choose image
                </Button>
                {settings.logoPreview ? (
                  <Button
                    variant="ghost"
                    onClick={() => {
                      updateSettings({ logoPreview: null });
                      toast.success("Logo cleared");
                    }}
                  >
                    <Trash2 className="mr-1.5 h-4 w-4" /> Remove
                  </Button>
                ) : null}
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  updateSettings({ logoPreview: URL.createObjectURL(f) });
                  toast.success("Logo preview updated");
                }}
              />
            </div>
          </div>
        </Card>

        <Card title="Purchasing">
          <div className="space-y-1.5">
            <Label htmlFor="currency">Currency</Label>
            <Select value={settings.currency} onValueChange={(v) => updateSettings({ currency: v })}>
              <SelectTrigger id="currency" className="h-11 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD — US Dollar</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="manager">Default approval manager</Label>
            <Select
              value={settings.approvalManager}
              onValueChange={(v) => updateSettings({ approvalManager: v })}
            >
              <SelectTrigger id="manager" className="h-11 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {managers.map((m) => (
                  <SelectItem key={m.id} value={m.name}>
                    {m.name} — {m.role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="po">Purchase order numbering</Label>
            <Select value={settings.poFormat} onValueChange={(v) => updateSettings({ poFormat: v })}>
              <SelectTrigger id="po" className="h-11 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="SP-YYYY-####">SP-YYYY-#### (SP-2026-0148)</SelectItem>
                <SelectItem value="PO-####">PO-#### (PO-0148)</SelectItem>
                <SelectItem value="SWAMP-YYYY-###">SWAMP-YYYY-### (SWAMP-2026-148)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        <Card title="Notifications" description="Who gets a nudge when things happen.">
          <Toggle
            label="Email me when a request is submitted"
            checked={settings.notifyOnSubmit}
            onChange={(v) => updateSettings({ notifyOnSubmit: v })}
          />
          <Toggle
            label="Email the requester after an approval or denial"
            checked={settings.notifyOnDecision}
            onChange={(v) => updateSettings({ notifyOnDecision: v })}
          />
          <Toggle
            label="Alert me when inventory drops below the reorder level"
            checked={settings.notifyLowStock}
            onChange={(v) => updateSettings({ notifyLowStock: v })}
          />
        </Card>

        <Card title="Appearance">
          <div className="space-y-1.5">
            <Label htmlFor="appearance">Theme</Label>
            <Select
              value={settings.appearance}
              onValueChange={(v) => {
                updateSettings({ appearance: v as "Light" | "Dark" });
                document.documentElement.classList.toggle("dark", v === "Dark");
              }}
            >
              <SelectTrigger id="appearance" className="h-11 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Light">Light — warm cream</SelectItem>
                <SelectItem value="Dark">Dark — deep swamp</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-4 rounded-xl border border-border p-4">
      <span className="text-sm font-medium">{label}</span>
      <Switch checked={checked} onCheckedChange={onChange} />
    </label>
  );
}
