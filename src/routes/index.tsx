import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  ClipboardList,
  Clock,
  DollarSign,
  PlusCircle,
  Receipt,
  ThumbsDown,
  ThumbsUp,
  XCircle,
  CheckCircle2,
} from "lucide-react";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { PriorityBadge, StatusBadge } from "@/components/status";
import {
  ApproveDialog,
  DenyDialog,
  RequestDetailDialog,
} from "@/components/request-dialogs";
import { useApp } from "@/lib/app-state";
import { currency, dateTime, shortDate } from "@/lib/format";
import { requestTotal, type PurchaseRequest } from "@/lib/types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Swamp Purchasing" },
      {
        name: "description",
        content:
          "Pending approvals, spending, and low stock at a glance for the swamp tour crew.",
      },
      { property: "og:title", content: "Swamp Purchasing Dashboard" },
      {
        property: "og:description",
        content: "Pending approvals, spending, and low stock at a glance.",
      },
    ],
  }),
  component: Dashboard,
});

const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

function StatCard({
  label,
  value,
  icon: Icon,
  tone = "default",
}: {
  label: string;
  value: string;
  icon: React.ElementType;
  tone?: "default" | "warning" | "success" | "danger" | "gold";
}) {
  const tones = {
    default: "bg-primary/10 text-primary",
    warning: "bg-warning/20 text-warning-foreground",
    success: "bg-success/15 text-success",
    danger: "bg-destructive/12 text-destructive",
    gold: "bg-gold/20 text-gold-foreground",
  } as const;
  return (
    <div className="card-surface flex items-center gap-4 p-5">
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}>
        <Icon className="h-6 w-6" />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="truncate text-2xl font-semibold">{value}</p>
      </div>
    </div>
  );
}

function Dashboard() {
  const { requests, inventory } = useApp();
  const navigate = useNavigate();
  const [detail, setDetail] = useState<PurchaseRequest | null>(null);
  const [approving, setApproving] = useState<PurchaseRequest | null>(null);
  const [denying, setDenying] = useState<PurchaseRequest | null>(null);

  const pending = requests.filter((r) => r.status === "Pending Approval");
  const approved = requests.filter((r) => r.status === "Approved");
  const denied = requests.filter((r) => r.status === "Denied");
  const receiptsNeeded = requests.filter(
    (r) => (r.status === "Purchased" || r.status === "Completed") && !r.receipt,
  );

  const monthSpend = useMemo(() => {
    const now = new Date();
    return requests
      .filter((r) => {
        const d = new Date(r.requestDate + "T12:00:00");
        return (
          d.getMonth() === now.getMonth() &&
          d.getFullYear() === now.getFullYear() &&
          r.status !== "Denied" &&
          r.status !== "Draft"
        );
      })
      .reduce((s, r) => s + requestTotal(r), 0);
  }, [requests]);

  const byCategory = useMemo(() => {
    const map = new Map<string, number>();
    requests
      .filter((r) => r.status !== "Denied" && r.status !== "Draft")
      .forEach((r) => map.set(r.category, (map.get(r.category) ?? 0) + requestTotal(r)));
    return [...map.entries()]
      .map(([name, value]) => ({ name, value: Math.round(value) }))
      .sort((a, b) => b.value - a.value);
  }, [requests]);

  const byStatus = useMemo(() => {
    const map = new Map<string, number>();
    requests.forEach((r) => map.set(r.status, (map.get(r.status) ?? 0) + 1));
    return [...map.entries()].map(([name, value]) => ({ name, value }));
  }, [requests]);

  const lowStock = inventory.filter((i) => i.quantity <= i.reorderLevel);

  const activity = useMemo(
    () =>
      requests
        .flatMap((r) => r.activity.map((a) => ({ ...a, po: r.poNumber })))
        .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
        .slice(0, 8),
    [requests],
  );

  const recent = [...requests]
    .sort((a, b) => b.requestDate.localeCompare(a.requestDate))
    .slice(0, 5);

  return (
    <AppShell
      title="Dashboard"
      description="Everything happening with purchasing right now."
      actions={
        <>
          <Button asChild size="lg">
            <Link to="/requests/new">
              <PlusCircle className="mr-1.5 h-5 w-5" /> Create Purchase Request
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/requests" search={{ tab: "Pending Approval" }}>
              Review Pending Requests
            </Link>
          </Button>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total Requests" value={String(requests.length)} icon={ClipboardList} />
        <StatCard
          label="Pending Approval"
          value={String(pending.length)}
          icon={Clock}
          tone="warning"
        />
        <StatCard
          label="Approved"
          value={String(approved.length)}
          icon={CheckCircle2}
          tone="success"
        />
        <StatCard label="Denied" value={String(denied.length)} icon={XCircle} tone="danger" />
        <StatCard
          label="This Month's Estimated Spend"
          value={currency(monthSpend)}
          icon={DollarSign}
          tone="gold"
        />
        <StatCard
          label="Receipts Still Needed"
          value={String(receiptsNeeded.length)}
          icon={Receipt}
          tone="warning"
        />
      </div>

      <section className="card-surface mt-6 p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Waiting on your approval</h2>
          <span className="rounded-full bg-warning/20 px-3 py-1 text-sm font-semibold text-warning-foreground">
            {pending.length} pending
          </span>
        </div>
        {pending.length === 0 ? (
          <p className="rounded-xl bg-muted/50 p-6 text-center text-muted-foreground">
            All caught up — nothing is waiting for a decision.
          </p>
        ) : (
          <ul className="space-y-3">
            {pending.map((r) => (
              <li
                key={r.id}
                className="flex flex-col gap-3 rounded-xl border border-border p-4 lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{r.title}</p>
                    <PriorityBadge priority={r.priority} />
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {r.poNumber} · {r.requester} · {r.department} · needed by{" "}
                    {shortDate(r.neededBy)} ·{" "}
                    <span className="font-semibold text-foreground">
                      {currency(requestTotal(r))}
                    </span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" onClick={() => setDetail(r)}>
                    View
                  </Button>
                  <Button
                    className="bg-success text-success-foreground hover:bg-success/90"
                    onClick={() => setApproving(r)}
                  >
                    <ThumbsUp className="mr-1.5 h-4 w-4" /> Approve
                  </Button>
                  <Button variant="destructive" onClick={() => setDenying(r)}>
                    <ThumbsDown className="mr-1.5 h-4 w-4" /> Deny
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className="card-surface p-5 sm:p-6">
          <h2 className="mb-4 text-xl font-semibold">Spending by category</h2>
          {byCategory.length === 0 ? (
            <p className="text-muted-foreground">No spending recorded yet.</p>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={byCategory} margin={{ left: 4, right: 8 }}>
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11 }}
                    interval={0}
                    angle={-25}
                    textAnchor="end"
                    height={70}
                  />
                  <YAxis tick={{ fontSize: 11 }} width={60} />
                  <Tooltip
                    formatter={(v: number) => currency(v)}
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid var(--border)",
                      background: "var(--card)",
                    }}
                  />
                  <Bar dataKey="value" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        <section className="card-surface p-5 sm:p-6">
          <h2 className="mb-4 text-xl font-semibold">Requests by status</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={byStatus} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95}>
                  {byStatus.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid var(--border)",
                    background: "var(--card)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-2 flex flex-wrap gap-3 text-sm">
            {byStatus.map((s, i) => (
              <li key={s.name} className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ background: CHART_COLORS[i % CHART_COLORS.length] }}
                />
                {s.name} ({s.value})
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <section className="card-surface p-5 sm:p-6 xl:col-span-2">
          <h2 className="mb-4 text-xl font-semibold">Recent purchase requests</h2>
          <ul className="divide-y divide-border">
            {recent.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <button
                    className="text-left font-medium hover:underline"
                    onClick={() => setDetail(r)}
                  >
                    {r.title}
                  </button>
                  <p className="text-sm text-muted-foreground">
                    {r.poNumber} · {r.requester} · {shortDate(r.requestDate)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold">{currency(requestTotal(r))}</span>
                  <StatusBadge status={r.status} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="card-surface p-5 sm:p-6">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold">
            <AlertTriangle className="h-5 w-5 text-warning" /> Low stock
          </h2>
          {lowStock.length === 0 ? (
            <p className="text-muted-foreground">Everything is above its reorder level.</p>
          ) : (
            <ul className="space-y-3">
              {lowStock.slice(0, 6).map((i) => (
                <li key={i.id} className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{i.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {i.quantity} on hand · reorder at {i.reorderLevel}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigate({ to: "/requests/new", search: { item: i.id } })}
                  >
                    Request
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="card-surface mt-6 p-5 sm:p-6">
        <h2 className="mb-4 text-xl font-semibold">Recent activity</h2>
        <ol className="space-y-4">
          {activity.map((a) => (
            <li key={a.id} className="flex gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold" />
              <div>
                <p className="text-sm font-medium">
                  {a.message} — {a.po}
                </p>
                <p className="text-xs text-muted-foreground">
                  {a.actor} · {dateTime(a.at)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <RequestDetailDialog
        request={detail}
        onOpenChange={(o) => !o && setDetail(null)}
        onApprove={(r) => {
          setDetail(null);
          setApproving(r);
        }}
        onDeny={(r) => {
          setDetail(null);
          setDenying(r);
        }}
      />
      <ApproveDialog request={approving} onOpenChange={(o) => !o && setApproving(null)} />
      <DenyDialog request={denying} onOpenChange={(o) => !o && setDenying(null)} />
    </AppShell>
  );
}
