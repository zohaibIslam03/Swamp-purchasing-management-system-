import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import {
  RequestForm,
  draftFromRequest,
  emptyDraft,
  type RequestDraft,
} from "@/components/request-form";
import { useApp } from "@/lib/app-state";
import { todayISO, uid } from "@/lib/format";
import type { PurchaseRequest, RequestStatus } from "@/lib/types";
import { toast } from "sonner";

type Search = { edit?: string | undefined; item?: string | undefined };

export const Route = createFileRoute("/requests/new")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    edit: typeof search["edit"] === "string" ? search["edit"] : undefined,
    item: typeof search["item"] === "string" ? search["item"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "New Purchase Request — Swamp Purchasing" },
      {
        name: "description",
        content: "Create a purchase request with itemized costs, vendor, and needed-by date.",
      },
      { property: "og:title", content: "New Purchase Request" },
      { property: "og:description", content: "Create a purchase request in a few steps." },
    ],
  }),
  component: NewRequestPage,
});

function NewRequestPage() {
  const { edit, item } = Route.useSearch();
  const { requests, inventory, addRequest, updateRequest, nextPoNumber, currentUser } = useApp();
  const navigate = useNavigate();

  const existing = edit ? requests.find((r) => r.id === edit) : undefined;

  const [draft, setDraft] = useState<RequestDraft>(() => {
    if (existing) return draftFromRequest(existing);
    const inv = item ? inventory.find((i) => i.id === item) : undefined;
    if (inv) {
      const qty = Math.max(inv.reorderLevel * 2 - inv.quantity, 1);
      return {
        ...emptyDraft(),
        title: `Restock ${inv.name}`,
        category: inv.category,
        vendor: inv.vendor,
        purpose: `Stock is down to ${inv.quantity} with a reorder level of ${inv.reorderLevel}.`,
        items: [
          {
            id: uid(),
            name: inv.name,
            description: `${inv.sku} · ${inv.location}`,
            quantity: qty,
            unitPrice: inv.unitCost,
          },
        ],
      };
    }
    return emptyDraft();
  });

  const save = (status: RequestStatus) => {
    const items = draft.items.filter((i) => i.name.trim());
    if (existing) {
      updateRequest(
        existing.id,
        { ...draft, items: items.length ? items : draft.items, status },
        status === "Draft" ? "Updated the draft" : "Updated and submitted for approval",
      );
      toast.success(status === "Draft" ? "Draft saved" : `${existing.poNumber} sent for approval`);
    } else {
      const po = nextPoNumber();
      const record: PurchaseRequest = {
        id: uid(),
        poNumber: po,
        requestDate: todayISO(),
        status,
        ...draft,
        items: items.length ? items : draft.items,
        activity: [
          {
            id: uid(),
            at: new Date().toISOString(),
            actor: draft.requester || currentUser,
            message: status === "Draft" ? "Created the request as a draft" : "Submitted for approval",
          },
        ],
      };
      addRequest(record);
      toast.success(status === "Draft" ? `Draft ${po} saved` : `${po} sent for approval`);
    }
    navigate({ to: "/requests", search: { tab: status === "Draft" ? "Draft" : "Pending Approval" } });
  };

  return (
    <AppShell
      title={existing ? `Edit ${existing.poNumber}` : "New Purchase Request"}
      description="Fill in what you need and send it to a manager for approval."
    >
      <RequestForm
        draft={draft}
        setDraft={setDraft}
        onSaveDraft={() => save("Draft")}
        onSubmit={() => save("Pending Approval")}
        onCancel={() => navigate({ to: "/requests", search: {} })}
      />
    </AppShell>
  );
}
