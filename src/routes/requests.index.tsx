import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Check,
  Copy,
  Eye,
  MoreHorizontal,
  Pencil,
  PlusCircle,
  Search,
  ShoppingCart,
  ThumbsDown,
  ThumbsUp,
  Trash2,
} from "lucide-react";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PriorityBadge, ReceiptBadge, StatusBadge } from "@/components/status";
import {
  ApproveDialog,
  ConfirmDialog,
  DenyDialog,
  RequestDetailDialog,
} from "@/components/request-dialogs";
import { useApp } from "@/lib/app-state";
import { currency, shortDate } from "@/lib/format";
import {
  CATEGORIES,
  DEPARTMENTS,
  PRIORITIES,
  REQUEST_STATUSES,
  requestTotal,
  type PurchaseRequest,
} from "@/lib/types";
import { toast } from "sonner";

type Search = { tab?: string | undefined };

export const Route = createFileRoute("/requests/")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    tab: typeof search["tab"] === "string" ? search["tab"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Purchase Requests — Swamp Purchasing" },
      {
        name: "description",
        content: "Search, filter, approve, deny, and track every purchase request in one place.",
      },
      { property: "og:title", content: "Purchase Requests" },
      { property: "og:description", content: "Track and approve purchase requests." },
    ],
  }),
  component: RequestsPage,
});

const TABS = ["All", ...REQUEST_STATUSES] as const;

function RequestsPage() {
  const { requests, deleteRequest, duplicateRequest, setStatus } = useApp();
  const navigate = useNavigate();
  const { tab: initialTab } = Route.useSearch();

  const [tab, setTab] = useState<string>(initialTab ?? "All");
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("all");
  const [priority, setPriority] = useState("all");
  const [department, setDepartment] = useState("all");
  const [requester, setRequester] = useState("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sort, setSort] = useState("date-desc");

  const [detail, setDetail] = useState<PurchaseRequest | null>(null);
  const [approving, setApproving] = useState<PurchaseRequest | null>(null);
  const [denying, setDenying] = useState<PurchaseRequest | null>(null);
  const [deleting, setDeleting] = useState<PurchaseRequest | null>(null);

  const requesters = [...new Set(requests.map((r) => r.requester))];

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    let list = requests.filter((r) => {
      if (tab !== "All" && r.status !== tab) return false;
      if (category !== "all" && r.category !== category) return false;
      if (priority !== "all" && r.priority !== priority) return false;
      if (department !== "all" && r.department !== department) return false;
      if (requester !== "all" && r.requester !== requester) return false;
      if (from && r.requestDate < from) return false;
      if (to && r.requestDate > to) return false;
      if (!term) return true;
      return [
        r.poNumber,
        r.title,
        r.requester,
        r.department,
        r.vendor,
        ...r.items.map((i) => i.name),
      ]
        .join(" ")
        .toLowerCase()
        .includes(term);
    });
    list = [...list].sort((a, b) => {
      switch (sort) {
        case "date-asc":
          return a.requestDate.localeCompare(b.requestDate);
        case "total-desc":
          return requestTotal(b) - requestTotal(a);
        case "total-asc":
          return requestTotal(a) - requestTotal(b);
        case "needed-asc":
          return a.neededBy.localeCompare(b.neededBy);
        default:
          return b.requestDate.localeCompare(a.requestDate);
      }
    });
    return list;
  }, [requests, tab, q, category, priority, department, requester, from, to, sort]);

  const actions = (r: PurchaseRequest) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={`Actions for ${r.poNumber}`}>
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuItem onSelect={() => setDetail(r)}>
          <Eye className="mr-2 h-4 w-4" /> View
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => navigate({ to: "/requests/new", search: { edit: r.id } })}
        >
          <Pencil className="mr-2 h-4 w-4" /> Edit
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => {
            duplicateRequest(r.id);
            toast.success("Request duplicated as a draft");
          }}
        >
          <Copy className="mr-2 h-4 w-4" /> Duplicate
        </DropdownMenuItem>
        {r.status === "Pending Approval" ? (
          <>
            <DropdownMenuItem onSelect={() => setApproving(r)}>
              <ThumbsUp className="mr-2 h-4 w-4" /> Approve
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setDenying(r)}>
              <ThumbsDown className="mr-2 h-4 w-4" /> Deny
            </DropdownMenuItem>
          </>
        ) : null}
        {r.status === "Draft" ? (
          <DropdownMenuItem
            onSelect={() => {
              setStatus(r.id, "Pending Approval");
              toast.success("Sent for approval");
            }}
          >
            <Check className="mr-2 h-4 w-4" /> Submit for approval
          </DropdownMenuItem>
        ) : null}
        {r.status === "Approved" ? (
          <DropdownMenuItem
            onSelect={() => {
              setStatus(r.id, "Purchased");
              toast.success("Marked as purchased");
            }}
          >
            <ShoppingCart className="mr-2 h-4 w-4" /> Mark as Purchased
          </DropdownMenuItem>
        ) : null}
        {r.status === "Purchased" ? (
          <DropdownMenuItem
            onSelect={() => {
              setStatus(r.id, "Completed");
              toast.success("Marked as completed");
            }}
          >
            <Check className="mr-2 h-4 w-4" /> Mark as Completed
          </DropdownMenuItem>
        ) : null}
        <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => setDeleting(r)}>
          <Trash2 className="mr-2 h-4 w-4" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <AppShell
      title="Purchase Requests"
      description="Everything requested by the crew, with the latest status."
      actions={
        <Button asChild size="lg">
          <Link to="/requests/new">
            <PlusCircle className="mr-1.5 h-5 w-5" /> New Request
          </Link>
        </Button>
      }
    >
      <div className="card-surface p-4 sm:p-5">
        <div className="relative">
          <Search className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="h-12 pl-11 text-base"
            placeholder="Search by PO number, item, requester, department, or vendor"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search requests"
          />
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <FilterSelect label="Category" value={category} onChange={setCategory} options={[...CATEGORIES]} />
          <FilterSelect label="Priority" value={priority} onChange={setPriority} options={[...PRIORITIES]} />
          <FilterSelect label="Department" value={department} onChange={setDepartment} options={[...DEPARTMENTS]} />
          <FilterSelect label="Requester" value={requester} onChange={setRequester} options={requesters} />
          <div className="space-y-1.5">
            <Label htmlFor="from">From date</Label>
            <Input id="from" type="date" className="h-11" value={from} onChange={(e) => setFrom(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="to">To date</Label>
            <Input id="to" type="date" className="h-11" value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
                  tab === t
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card hover:bg-muted"
                }`}
              >
                {t === "Pending Approval" ? "Pending" : t}
              </button>
            ))}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="sort">Sort by</Label>
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger id="sort" className="h-11 w-full sm:w-56">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date-desc">Newest first</SelectItem>
                <SelectItem value="date-asc">Oldest first</SelectItem>
                <SelectItem value="total-desc">Highest total</SelectItem>
                <SelectItem value="total-asc">Lowest total</SelectItem>
                <SelectItem value="needed-asc">Needed soonest</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        Showing {filtered.length} of {requests.length} requests
      </p>

      {filtered.length === 0 ? (
        <div className="card-surface mt-4 p-10 text-center">
          <p className="text-lg font-semibold">No requests match your search</p>
          <p className="mt-1 text-muted-foreground">
            Try clearing a filter, or start a brand new request.
          </p>
          <Button asChild className="mt-4">
            <Link to="/requests/new">Create a request</Link>
          </Button>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="card-surface mt-4 hidden overflow-x-auto lg:block">
            <table className="w-full text-sm">
              <thead className="bg-muted/60 text-left">
                <tr>
                  <th className="px-4 py-3 font-semibold">Request</th>
                  <th className="px-4 py-3 font-semibold">Requester</th>
                  <th className="px-4 py-3 font-semibold">Dates</th>
                  <th className="px-4 py-3 font-semibold">Vendor</th>
                  <th className="px-4 py-3 text-right font-semibold">Estimated</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id} className="border-t border-border align-top hover:bg-muted/40">
                    <td className="px-4 py-4">
                      <button className="text-left font-semibold hover:underline" onClick={() => setDetail(r)}>
                        {r.title}
                      </button>
                      <p className="text-xs text-muted-foreground">
                        {r.poNumber} · {r.category}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {r.items.map((i) => i.name).join(", ")}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <p>{r.requester}</p>
                      <p className="text-xs text-muted-foreground">{r.department}</p>
                    </td>
                    <td className="px-4 py-4 text-xs">
                      <p>Requested {shortDate(r.requestDate)}</p>
                      <p className="text-muted-foreground">Needed {shortDate(r.neededBy)}</p>
                    </td>
                    <td className="px-4 py-4">{r.vendor || "—"}</td>
                    <td className="px-4 py-4 text-right font-semibold">{currency(requestTotal(r))}</td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col items-start gap-1.5">
                        <StatusBadge status={r.status} />
                        <PriorityBadge priority={r.priority} />
                        <ReceiptBadge
                          hasReceipt={!!r.receipt}
                          needed={r.status === "Purchased" || r.status === "Completed"}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex justify-end gap-1">
                        {r.status === "Pending Approval" ? (
                          <>
                            <Button
                              size="sm"
                              className="bg-success text-success-foreground hover:bg-success/90"
                              onClick={() => setApproving(r)}
                            >
                              Approve
                            </Button>
                            <Button size="sm" variant="destructive" onClick={() => setDenying(r)}>
                              Deny
                            </Button>
                          </>
                        ) : null}
                        {actions(r)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="mt-4 space-y-4 lg:hidden">
            {filtered.map((r) => (
              <article key={r.id} className="card-surface p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <button className="text-left text-lg font-semibold hover:underline" onClick={() => setDetail(r)}>
                      {r.title}
                    </button>
                    <p className="text-xs text-muted-foreground">
                      {r.poNumber} · {r.category}
                    </p>
                  </div>
                  {actions(r)}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <StatusBadge status={r.status} />
                  <PriorityBadge priority={r.priority} />
                  <ReceiptBadge
                    hasReceipt={!!r.receipt}
                    needed={r.status === "Purchased" || r.status === "Completed"}
                  />
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                  <Cell label="Requester" value={`${r.requester} (${r.department})`} />
                  <Cell label="Vendor" value={r.vendor || "—"} />
                  <Cell label="Requested" value={shortDate(r.requestDate)} />
                  <Cell label="Needed by" value={shortDate(r.neededBy)} />
                  <Cell label="Estimated total" value={currency(requestTotal(r))} />
                  <Cell label="Items" value={String(r.items.length)} />
                </dl>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button variant="outline" className="flex-1" onClick={() => setDetail(r)}>
                    View
                  </Button>
                  {r.status === "Pending Approval" ? (
                    <>
                      <Button
                        className="flex-1 bg-success text-success-foreground hover:bg-success/90"
                        onClick={() => setApproving(r)}
                      >
                        Approve
                      </Button>
                      <Button variant="destructive" className="flex-1" onClick={() => setDenying(r)}>
                        Deny
                      </Button>
                    </>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </>
      )}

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
      <ConfirmDialog
        open={!!deleting}
        title={`Delete ${deleting?.poNumber}?`}
        description="This removes the request from the list. This cannot be undone."
        confirmLabel="Delete request"
        destructive
        onOpenChange={(o) => !o && setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            deleteRequest(deleting.id);
            toast.success("Request deleted");
          }
          setDeleting(null);
        }}
      />
    </AppShell>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={`f-${label}`}>{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={`f-${label}`} className="h-11 w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All {label.toLowerCase()}s</SelectItem>
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}
