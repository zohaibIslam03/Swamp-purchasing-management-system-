export type RequestStatus =
  | "Draft"
  | "Pending Approval"
  | "Approved"
  | "Denied"
  | "Purchased"
  | "Completed";

export const REQUEST_STATUSES: RequestStatus[] = [
  "Draft",
  "Pending Approval",
  "Approved",
  "Denied",
  "Purchased",
  "Completed",
];

export type Priority = "Low" | "Normal" | "High" | "Urgent";
export const PRIORITIES: Priority[] = ["Low", "Normal", "High", "Urgent"];

export const DEPARTMENTS = [
  "Gift Shop",
  "Boats",
  "Buses",
  "Maintenance",
  "Office",
  "Operations",
  "Other",
] as const;
export type Department = (typeof DEPARTMENTS)[number];

export const CATEGORIES = [
  "Apparel",
  "Toys",
  "Souvenirs",
  "Snacks",
  "Drinks",
  "Boat Supplies",
  "Bus Supplies",
  "Maintenance",
  "Office Supplies",
  "Other",
] as const;
export type Category = (typeof CATEGORIES)[number];

export type LineItem = {
  id: string;
  name: string;
  description: string;
  quantity: number;
  unitPrice: number;
};

export type ReceiptFile = {
  name: string;
  size: number;
  type: string;
  previewUrl?: string | undefined;
};

export type ActivityEntry = {
  id: string;
  at: string;
  actor: string;
  message: string;
};

export type PurchaseRequest = {
  id: string;
  poNumber: string;
  title: string;
  requester: string;
  department: Department;
  category: Category;
  priority: Priority;
  requestDate: string;
  neededBy: string;
  vendor: string;
  purpose: string;
  notes: string;
  status: RequestStatus;
  items: LineItem[];
  receipt?: ReceiptFile | null | undefined;
  denialReason?: string | undefined;
  managerNote?: string | undefined;
  decidedAt?: string | undefined;
  activity: ActivityEntry[];
};

export type InventoryItem = {
  id: string;
  name: string;
  sku: string;
  category: Category;
  location: string;
  quantity: number;
  reorderLevel: number;
  unitCost: number;
  vendor: string;
};

export type Vendor = {
  id: string;
  name: string;
  contact: string;
  phone: string;
  email: string;
  categories: Category[];
  address: string;
  notes: string;
  active: boolean;
};

export type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: "Employee" | "Manager" | "Administrator";
  department: Department;
  active: boolean;
};

export type Settings = {
  companyName: string;
  logoPreview: string | null;
  currency: string;
  approvalManager: string;
  poFormat: string;
  notifyOnSubmit: boolean;
  notifyOnDecision: boolean;
  notifyLowStock: boolean;
  appearance: "Light" | "Dark";
};

export const requestTotal = (r: Pick<PurchaseRequest, "items">) =>
  r.items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);
