import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  defaultSettings,
  sampleInventory,
  sampleRequests,
  sampleTeam,
  sampleVendors,
} from "./sample-data";
import type {
  ActivityEntry,
  InventoryItem,
  PurchaseRequest,
  ReceiptFile,
  RequestStatus,
  Settings,
  TeamMember,
  Vendor,
} from "./types";
import { uid } from "./format";

type AppState = {
  loggedIn: boolean;
  currentUser: string;
  login: (u: string, p: string) => boolean;
  logout: () => void;

  requests: PurchaseRequest[];
  inventory: InventoryItem[];
  vendors: Vendor[];
  team: TeamMember[];
  settings: Settings;

  nextPoNumber: () => string;
  addRequest: (r: PurchaseRequest) => void;
  updateRequest: (id: string, patch: Partial<PurchaseRequest>, activity?: string) => void;
  deleteRequest: (id: string) => void;
  duplicateRequest: (id: string) => PurchaseRequest | undefined;
  setStatus: (id: string, status: RequestStatus, extra?: Partial<PurchaseRequest>) => void;
  setReceipt: (id: string, receipt: ReceiptFile | null) => void;

  addInventory: (i: InventoryItem) => void;
  updateInventory: (id: string, patch: Partial<InventoryItem>) => void;
  deleteInventory: (id: string) => void;

  addVendor: (v: Vendor) => void;
  updateVendor: (id: string, patch: Partial<Vendor>) => void;
  deleteVendor: (id: string) => void;

  addMember: (m: TeamMember) => void;
  updateMember: (id: string, patch: Partial<TeamMember>) => void;
  deleteMember: (id: string) => void;

  updateSettings: (patch: Partial<Settings>) => void;
};

const Ctx = createContext<AppState | null>(null);

const entry = (actor: string, message: string): ActivityEntry => ({
  id: uid(),
  at: new Date().toISOString(),
  actor,
  message,
});

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [requests, setRequests] = useState<PurchaseRequest[]>(sampleRequests);
  const [inventory, setInventory] = useState<InventoryItem[]>(sampleInventory);
  const [vendors, setVendors] = useState<Vendor[]>(sampleVendors);
  const [team, setTeam] = useState<TeamMember[]>(sampleTeam);
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  const currentUser = settings.approvalManager;

  const login = useCallback((u: string, p: string) => {
    const ok = u.trim().toLowerCase() === "admin" && p === "admin";
    if (ok) setLoggedIn(true);
    return ok;
  }, []);

  const logout = useCallback(() => setLoggedIn(false), []);

  const nextPoNumber = useCallback(() => {
    const nums = requests
      .map((r) => Number.parseInt(r.poNumber.split("-").pop() ?? "0", 10))
      .filter((n) => !Number.isNaN(n));
    const next = (nums.length ? Math.max(...nums) : 0) + 1;
    return `SP-${new Date().getFullYear()}-${String(next).padStart(4, "0")}`;
  }, [requests]);

  const addRequest = useCallback((r: PurchaseRequest) => {
    setRequests((prev) => [r, ...prev]);
  }, []);

  const updateRequest = useCallback(
    (id: string, patch: Partial<PurchaseRequest>, activity?: string) => {
      setRequests((prev) =>
        prev.map((r) =>
          r.id === id
            ? {
                ...r,
                ...patch,
                activity: activity ? [...r.activity, entry(currentUser, activity)] : r.activity,
              }
            : r,
        ),
      );
    },
    [currentUser],
  );

  const deleteRequest = useCallback((id: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const duplicateRequest = useCallback(
    (id: string) => {
      const src = requests.find((r) => r.id === id);
      if (!src) return undefined;
      const copy: PurchaseRequest = {
        ...src,
        id: uid(),
        poNumber: nextPoNumber(),
        title: `${src.title} (copy)`,
        status: "Draft",
        requestDate: new Date().toISOString().slice(0, 10),
        receipt: null,
        denialReason: undefined,
        managerNote: undefined,
        decidedAt: undefined,
        items: src.items.map((i) => ({ ...i, id: uid() })),
        activity: [entry(currentUser, "Duplicated from " + src.poNumber)],
      };
      setRequests((prev) => [copy, ...prev]);
      return copy;
    },
    [requests, nextPoNumber, currentUser],
  );

  const setStatus = useCallback(
    (id: string, status: RequestStatus, extra?: Partial<PurchaseRequest>) => {
      const messages: Record<RequestStatus, string> = {
        Draft: "Moved back to draft",
        "Pending Approval": "Submitted for approval",
        Approved: "Approved the request",
        Denied: "Denied the request",
        Purchased: "Marked as purchased",
        Completed: "Marked as completed",
      };
      updateRequest(id, { status, ...extra }, messages[status]);
    },
    [updateRequest],
  );

  const setReceipt = useCallback(
    (id: string, receipt: ReceiptFile | null) => {
      updateRequest(id, { receipt }, receipt ? "Attached a receipt" : "Removed the receipt");
    },
    [updateRequest],
  );

  const value = useMemo<AppState>(
    () => ({
      loggedIn,
      currentUser,
      login,
      logout,
      requests,
      inventory,
      vendors,
      team,
      settings,
      nextPoNumber,
      addRequest,
      updateRequest,
      deleteRequest,
      duplicateRequest,
      setStatus,
      setReceipt,
      addInventory: (i) => setInventory((p) => [i, ...p]),
      updateInventory: (id, patch) =>
        setInventory((p) => p.map((x) => (x.id === id ? { ...x, ...patch } : x))),
      deleteInventory: (id) => setInventory((p) => p.filter((x) => x.id !== id)),
      addVendor: (v) => setVendors((p) => [v, ...p]),
      updateVendor: (id, patch) =>
        setVendors((p) => p.map((x) => (x.id === id ? { ...x, ...patch } : x))),
      deleteVendor: (id) => setVendors((p) => p.filter((x) => x.id !== id)),
      addMember: (m) => setTeam((p) => [m, ...p]),
      updateMember: (id, patch) =>
        setTeam((p) => p.map((x) => (x.id === id ? { ...x, ...patch } : x))),
      deleteMember: (id) => setTeam((p) => p.filter((x) => x.id !== id)),
      updateSettings: (patch) => setSettings((p) => ({ ...p, ...patch })),
    }),
    [
      loggedIn,
      currentUser,
      login,
      logout,
      requests,
      inventory,
      vendors,
      team,
      settings,
      nextPoNumber,
      addRequest,
      updateRequest,
      deleteRequest,
      duplicateRequest,
      setStatus,
      setReceipt,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used inside AppStateProvider");
  return ctx;
}
