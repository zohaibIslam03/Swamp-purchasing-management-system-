import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Printer } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useApp } from "@/lib/app-state";
import { currency, shortDate } from "@/lib/format";
import {
  CATEGORIES,
  DEPARTMENTS,
  REQUEST_STATUSES,
  requestTotal,
} from "@/lib/types";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports — Swamp Purchasing" },
      {
        name: "description",
        content: "Spending by month, department, and category plus approval rates for the crew.",
      },
      { property: "og:title", content: "Purchasing Reports" },
      { property: "og:description", content: "Spending and approval reporting for tour operations." },
    ],
  }),
  component: ReportsPage,
});

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

const chartTooltip = {
  borderRadius: 12,
  border: "1px solid var(--border)",
  background: "var(--card)",
};

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="card-surface p-5 sm:p-6">
      <h2 className="mb-4 text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function ReportsPage() {
  const { requests } = useApp();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [department, setDepartment] = useState("all");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(
    () =>
      requests.filter((r) => {
        if (from && r.requestDate < from) return false;
        if (to && r.requestDate > to) return false;
        if (department !== "all" && r.department !== department) return false;
        if (category !== "all" && r.category !== category) return false;
        if (status !== "all" && r.status !== status) return false;
        return true;
      }),
    [requests, from, to, department, category, status],
  );

  const spendable = filtered.filter((r) => r.status !== "Denied" && r.status !== "Draft");

  const byMonth = useMemo(() => {
    const map = new Map<string, number>();
    spendable.forEach((r) => {
      const key = r.requestDate.slice(0, 7);
      map.set(key, (map.get(key) ?? 0) + requestTotal(r));
    });
    return [...map.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => ({
        name: new Date(k + "-01T12:00:00").toLocaleDateString("en-US", {
          month: "short",
          year: "2-digit",
        }),
        value: Math.round(v),
      }));
  }, [spendable]);

  const group = (key: "department" | "category") => {
    const map = new Map<string, number>();
    spendable.forEach((r) => map.set(r[key], (map.get(r[key]) ?? 0) + requestTotal(r)));
    return [...map.entries()]
      .map(([name, value]) => ({ name, value: Math.round(value) }))
      .sort((a, b) => b.value - a.value);
  };

  const byDepartment = useMemo(() => group("department"), [spendable]);
  const byCategory = useMemo(() => group("category"), [spendable]);

  const byStatus = useMemo(() => {
    const map = new Map<string, number>();
    filtered.forEach((r) => map.set(r.status, (map.get(r.status) ?? 0) + 1));
    return [...map.entries()].map(([name, value]) => ({ name, value }));
  }, [filtered]);

  const byEmployee = useMemo(() => {
    const map = new Map<string, { count: number; total: number }>();
    filtered.forEach((r) => {
      const cur = map.get(r.requester) ?? { count: 0, total: 0 };
      map.set(r.requester, { count: cur.count + 1, total: cur.total + requestTotal(r) });
    });
    return [...map.entries()]
      .map(([name, v]) => ({ name, ...v }))
      .sort((a, b) => b.total - a.total);
  }, [filtered]);

  const decided = filtered.filter((r) =>
    ["Approved", "Denied", "Purchased", "Completed"].includes(r.status),
  );
  const approvedCount = decided.filter((r) => r.status !== "Denied").length;
  const approvalRate = decided.length ? Math.round((approvedCount / decided.length) * 100) : 0;

  const avgApprovalDays = useMemo(() => {
    const times = filtered
      .filter((r) => r.decidedAt)
      .map(
        (r) =>
          (new Date(r.decidedAt!).getTime() - new Date(r.requestDate + "T12:00:00").getTime()) /
          86_400_000,
      )
      .filter((d) => d >= 0);
    if (!times.length) return "—";
    const avg = times.reduce((a, b) => a + b, 0) / times.length;
    return `${avg.toFixed(1)} days`;
  }, [filtered]);

  const outstanding = filtered.filter(
    (r) => (r.status === "Purchased" || r.status === "Completed") && !r.receipt,
  );

  const totalSpend = spendable.reduce((s, r) => s + requestTotal(r), 0);

  return (
    <AppShell
      title="Reports"
      description="How the crew is spending, and how quickly requests get decided."
      actions={
        <Button size="lg" variant="outline" onClick={() => window.print()}>
          <Printer className="mr-1.5 h-5 w-5" /> Print Report
        </Button>
      }
    >
      <div className="no-print card-surface grid gap-3 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-5">
        <div className="space-y-1.5">
          <Label htmlFor="rep-from">From date</Label>
          <Input id="rep-from" type="date" className="h-11" value={from} onChange={(e) => setFrom(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="rep-to">To date</Label>
          <Input id="rep-to" type="date" className="h-11" value={to} onChange={(e) => setTo(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="rep-dep">Department</Label>
          <Select value={department} onValueChange={setDepartment}>
            <SelectTrigger id="rep-dep" className="h-11 w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All departments</SelectItem>
              {DEPARTMENTS.map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="rep-cat">Category</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger id="rep-cat" className="h-11 w-full">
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
        <div className="space-y-1.5">
          <Label htmlFor="rep-status">Status</Label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger id="rep-status" className="h-11 w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              {REQUEST_STATUSES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Estimated spend" value={currency(totalSpend)} />
        <Stat label="Approval rate" value={`${approvalRate}%`} />
        <Stat label="Average approval time" value={avgApprovalDays} />
        <Stat label="Outstanding receipts" value={String(outstanding.length)} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="Estimated spending by month">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={byMonth}>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} width={64} />
                <Tooltip formatter={(v: number) => currency(v)} contentStyle={chartTooltip} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="var(--chart-1)"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Spending by department">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byDepartment} layout="vertical" margin={{ left: 24 }}>
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis type="category" dataKey="name" width={90} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v: number) => currency(v)} contentStyle={chartTooltip} />
                <Bar dataKey="value" fill="var(--chart-2)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Spending by category">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byCategory}>
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11 }}
                  interval={0}
                  angle={-25}
                  textAnchor="end"
                  height={70}
                />
                <YAxis tick={{ fontSize: 11 }} width={64} />
                <Tooltip formatter={(v: number) => currency(v)} contentStyle={chartTooltip} />
                <Bar dataKey="value" fill="var(--chart-4)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Requests by status">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={byStatus}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={95}
                  isAnimationActive={false}
                  label={(e: { name: string; value: number }) => `${e.name} (${e.value})`}
                >
                  {byStatus.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={chartTooltip} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="Requests by employee">
          {byEmployee.length === 0 ? (
            <p className="text-muted-foreground">No requests in this range.</p>
          ) : (
            <ul className="divide-y divide-border">
              {byEmployee.map((e) => (
                <li key={e.name} className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-medium">{e.name}</p>
                    <p className="text-sm text-muted-foreground">{e.count} requests</p>
                  </div>
                  <span className="font-semibold">{currency(e.total)}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Outstanding receipts">
          {outstanding.length === 0 ? (
            <p className="text-muted-foreground">Every purchase has a receipt attached.</p>
          ) : (
            <ul className="divide-y divide-border">
              {outstanding.map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{r.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {r.poNumber} · {r.requester} · {shortDate(r.requestDate)}
                    </p>
                  </div>
                  <span className="font-semibold">{currency(requestTotal(r))}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </AppShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="card-surface p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
    </div>
  );
}
