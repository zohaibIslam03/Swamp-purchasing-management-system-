import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime, j as Slot } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as Root } from "../_libs/radix-ui__react-label.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/brand-DNQH-sud.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var act = (id, at, actor, message) => ({
	id,
	at,
	actor,
	message
});
var sampleRequests = [
	{
		id: "r1",
		poNumber: "SP-2026-0148",
		title: "Summer gift shop t-shirt restock",
		requester: "Marcelle Doucet",
		department: "Gift Shop",
		category: "Apparel",
		priority: "High",
		requestDate: "2026-08-24",
		neededBy: "2026-09-05",
		vendor: "Bayou Threads Co.",
		purpose: "Adult sizes M and L are nearly sold out ahead of Labor Day weekend tours.",
		notes: "Reorder the alligator silhouette print, not the swamp map print.",
		status: "Pending Approval",
		items: [
			{
				id: "i1",
				name: "Adult tee - Gator print (M)",
				description: "Cotton, cream",
				quantity: 60,
				unitPrice: 7.25
			},
			{
				id: "i2",
				name: "Adult tee - Gator print (L)",
				description: "Cotton, cream",
				quantity: 60,
				unitPrice: 7.25
			},
			{
				id: "i3",
				name: "Youth tee - Gator print",
				description: "Cotton, green",
				quantity: 40,
				unitPrice: 5.9
			}
		],
		receipt: null,
		activity: [act("a1", "2026-08-24T14:10:00Z", "Marcelle Doucet", "Created the request as a draft"), act("a2", "2026-08-24T14:32:00Z", "Marcelle Doucet", "Submitted for approval")]
	},
	{
		id: "r2",
		poNumber: "SP-2026-0147",
		title: "Airboat engine oil and filters",
		requester: "Thibault Rousseau",
		department: "Boats",
		category: "Boat Supplies",
		priority: "Urgent",
		requestDate: "2026-08-22",
		neededBy: "2026-08-29",
		vendor: "Delta Marine Supply",
		purpose: "Scheduled 250-hour service on airboats 2 and 4 before the fall schedule.",
		notes: "Service window is Monday morning before the 9am tour.",
		status: "Pending Approval",
		items: [
			{
				id: "i4",
				name: "Marine engine oil 15W-40",
				description: "5 gallon pail",
				quantity: 4,
				unitPrice: 84.5
			},
			{
				id: "i5",
				name: "Oil filter kit",
				description: "Fits airboat 2 & 4",
				quantity: 6,
				unitPrice: 19.75
			},
			{
				id: "i6",
				name: "Fuel water separator",
				description: "Spin-on",
				quantity: 4,
				unitPrice: 26.4
			}
		],
		receipt: null,
		activity: [act("a3", "2026-08-22T09:05:00Z", "Thibault Rousseau", "Created the request"), act("a4", "2026-08-22T09:20:00Z", "Thibault Rousseau", "Submitted for approval")]
	},
	{
		id: "r3",
		poNumber: "SP-2026-0146",
		title: "Bottled water and cold drinks for dock cooler",
		requester: "Ainsley Boudreaux",
		department: "Operations",
		category: "Drinks",
		priority: "Normal",
		requestDate: "2026-08-18",
		neededBy: "2026-08-28",
		vendor: "Crescent City Provisions",
		purpose: "Dock cooler runs dry by mid-afternoon on hot days.",
		notes: "",
		status: "Approved",
		managerNote: "Approved. Keep the cooler stocked through September.",
		decidedAt: "2026-08-19T13:00:00Z",
		items: [{
			id: "i7",
			name: "Bottled water (24 pack)",
			description: "16.9 oz",
			quantity: 30,
			unitPrice: 4.35
		}, {
			id: "i8",
			name: "Assorted soda (12 pack)",
			description: "Cans",
			quantity: 12,
			unitPrice: 6.8
		}],
		receipt: null,
		activity: [act("a5", "2026-08-18T10:00:00Z", "Ainsley Boudreaux", "Submitted for approval"), act("a6", "2026-08-19T13:00:00Z", "Camille Fontenot", "Approved the request")]
	},
	{
		id: "r4",
		poNumber: "SP-2026-0145",
		title: "Toy alligators and souvenir cups",
		requester: "Marcelle Doucet",
		department: "Gift Shop",
		category: "Toys",
		priority: "Normal",
		requestDate: "2026-08-12",
		neededBy: "2026-08-26",
		vendor: "Pelican Novelty Wholesale",
		purpose: "Best selling souvenir items for families on weekend tours.",
		notes: "Cups should be the 20oz size this time.",
		status: "Purchased",
		managerNote: "Approved, use the wholesale account.",
		decidedAt: "2026-08-13T15:20:00Z",
		items: [{
			id: "i9",
			name: "Plush toy alligator 12in",
			description: "Green plush",
			quantity: 90,
			unitPrice: 3.4
		}, {
			id: "i10",
			name: "Souvenir cup 20oz",
			description: "Printed swamp tour logo",
			quantity: 120,
			unitPrice: 1.95
		}],
		receipt: null,
		activity: [
			act("a7", "2026-08-12T11:00:00Z", "Marcelle Doucet", "Submitted for approval"),
			act("a8", "2026-08-13T15:20:00Z", "Camille Fontenot", "Approved the request"),
			act("a9", "2026-08-20T16:40:00Z", "Marcelle Doucet", "Marked as purchased")
		]
	},
	{
		id: "r5",
		poNumber: "SP-2026-0144",
		title: "Bus first-aid kits and safety restock",
		requester: "Odette Landry",
		department: "Buses",
		category: "Bus Supplies",
		priority: "High",
		requestDate: "2026-08-05",
		neededBy: "2026-08-18",
		vendor: "Gulf Coast Safety Depot",
		purpose: "Two shuttle kits expired and one is missing burn gel.",
		notes: "",
		status: "Completed",
		managerNote: "Approved right away, safety item.",
		decidedAt: "2026-08-05T17:05:00Z",
		items: [{
			id: "i11",
			name: "Vehicle first-aid kit",
			description: "DOT compliant",
			quantity: 3,
			unitPrice: 42
		}, {
			id: "i12",
			name: "Fire extinguisher 2.5lb",
			description: "ABC dry chemical",
			quantity: 2,
			unitPrice: 38.5
		}],
		receipt: {
			name: "gulf-coast-safety-receipt.pdf",
			size: 184320,
			type: "application/pdf"
		},
		activity: [
			act("a10", "2026-08-05T09:15:00Z", "Odette Landry", "Submitted for approval"),
			act("a11", "2026-08-05T17:05:00Z", "Camille Fontenot", "Approved the request"),
			act("a12", "2026-08-08T12:00:00Z", "Odette Landry", "Marked as purchased"),
			act("a13", "2026-08-09T09:30:00Z", "Odette Landry", "Attached a receipt"),
			act("a14", "2026-08-09T09:31:00Z", "Camille Fontenot", "Marked as completed")
		]
	},
	{
		id: "r6",
		poNumber: "SP-2026-0143",
		title: "Espresso machine for the front office",
		requester: "Beau Guidry",
		department: "Office",
		category: "Office Supplies",
		priority: "Low",
		requestDate: "2026-07-28",
		neededBy: "2026-08-15",
		vendor: "Crescent City Provisions",
		purpose: "Staff coffee for early morning shifts.",
		notes: "",
		status: "Denied",
		denialReason: "Not a priority this quarter. Please resubmit after the fall season budget review.",
		decidedAt: "2026-07-29T10:45:00Z",
		items: [{
			id: "i13",
			name: "Espresso machine",
			description: "Countertop, 2 group",
			quantity: 1,
			unitPrice: 1249
		}],
		receipt: null,
		activity: [act("a15", "2026-07-28T08:40:00Z", "Beau Guidry", "Submitted for approval"), act("a16", "2026-07-29T10:45:00Z", "Camille Fontenot", "Denied the request")]
	},
	{
		id: "r7",
		poNumber: "SP-2026-0142",
		title: "Boat cleaning supplies restock",
		requester: "Thibault Rousseau",
		department: "Maintenance",
		category: "Maintenance",
		priority: "Normal",
		requestDate: "2026-07-20",
		neededBy: "2026-08-01",
		vendor: "Delta Marine Supply",
		purpose: "Weekly wash down of the fleet after brackish water runs.",
		notes: "",
		status: "Completed",
		managerNote: "",
		decidedAt: "2026-07-21T09:00:00Z",
		items: [
			{
				id: "i14",
				name: "Hull cleaner concentrate",
				description: "1 gallon",
				quantity: 6,
				unitPrice: 21.5
			},
			{
				id: "i15",
				name: "Deck brush with handle",
				description: "Stiff bristle",
				quantity: 4,
				unitPrice: 17.25
			},
			{
				id: "i16",
				name: "Microfiber towels (24 pack)",
				description: "",
				quantity: 3,
				unitPrice: 22
			}
		],
		receipt: {
			name: "delta-marine-invoice.pdf",
			size: 96e3,
			type: "application/pdf"
		},
		activity: [
			act("a17", "2026-07-20T10:10:00Z", "Thibault Rousseau", "Submitted for approval"),
			act("a18", "2026-07-21T09:00:00Z", "Camille Fontenot", "Approved the request"),
			act("a19", "2026-07-24T14:00:00Z", "Thibault Rousseau", "Marked as purchased"),
			act("a20", "2026-07-26T11:00:00Z", "Camille Fontenot", "Marked as completed")
		]
	},
	{
		id: "r8",
		poNumber: "SP-2026-0141",
		title: "Pickle chips and snack rack refill",
		requester: "Ainsley Boudreaux",
		department: "Gift Shop",
		category: "Snacks",
		priority: "Normal",
		requestDate: "2026-08-25",
		neededBy: "2026-09-10",
		vendor: "Crescent City Provisions",
		purpose: "Snack rack near the register sells out every weekend.",
		notes: "Add the spicy variety this time.",
		status: "Draft",
		items: [{
			id: "i17",
			name: "Pickle chips (case of 48)",
			description: "Local brand",
			quantity: 5,
			unitPrice: 31
		}, {
			id: "i18",
			name: "Praline packs (case of 36)",
			description: "",
			quantity: 4,
			unitPrice: 44.5
		}],
		receipt: null,
		activity: [act("a21", "2026-08-25T15:45:00Z", "Ainsley Boudreaux", "Created the request as a draft")]
	},
	{
		id: "r9",
		poNumber: "SP-2026-0140",
		title: "Souvenir postcards and magnets",
		requester: "Marcelle Doucet",
		department: "Gift Shop",
		category: "Souvenirs",
		priority: "Low",
		requestDate: "2026-08-02",
		neededBy: "2026-09-01",
		vendor: "Pelican Novelty Wholesale",
		purpose: "Low cost impulse items at the register.",
		notes: "",
		status: "Purchased",
		managerNote: "Approved.",
		decidedAt: "2026-08-03T08:30:00Z",
		items: [{
			id: "i19",
			name: "Postcard assortment (250)",
			description: "Swamp scenes",
			quantity: 2,
			unitPrice: 58
		}, {
			id: "i20",
			name: "Fridge magnets",
			description: "Gator and boat designs",
			quantity: 200,
			unitPrice: .85
		}],
		receipt: null,
		activity: [
			act("a22", "2026-08-02T12:00:00Z", "Marcelle Doucet", "Submitted for approval"),
			act("a23", "2026-08-03T08:30:00Z", "Camille Fontenot", "Approved the request"),
			act("a24", "2026-08-14T10:20:00Z", "Marcelle Doucet", "Marked as purchased")
		]
	},
	{
		id: "r10",
		poNumber: "SP-2026-0139",
		title: "Dock lighting replacement bulbs",
		requester: "Odette Landry",
		department: "Maintenance",
		category: "Maintenance",
		priority: "High",
		requestDate: "2026-08-26",
		neededBy: "2026-09-02",
		vendor: "Gulf Coast Safety Depot",
		purpose: "Three fixtures are out on the boarding dock for sunset tours.",
		notes: "",
		status: "Pending Approval",
		items: [{
			id: "i21",
			name: "LED flood bulb 60W eq",
			description: "Outdoor rated",
			quantity: 12,
			unitPrice: 9.6
		}, {
			id: "i22",
			name: "Weatherproof fixture",
			description: "",
			quantity: 3,
			unitPrice: 47
		}],
		receipt: null,
		activity: [act("a25", "2026-08-26T07:50:00Z", "Odette Landry", "Submitted for approval")]
	}
];
var sampleInventory = [
	{
		id: "v1",
		name: "Adult tee - Gator print",
		sku: "APP-TEE-001",
		category: "Apparel",
		location: "Gift Shop Stockroom",
		quantity: 18,
		reorderLevel: 40,
		unitCost: 7.25,
		vendor: "Bayou Threads Co."
	},
	{
		id: "v2",
		name: "Youth tee - Gator print",
		sku: "APP-TEE-002",
		category: "Apparel",
		location: "Gift Shop Stockroom",
		quantity: 34,
		reorderLevel: 25,
		unitCost: 5.9,
		vendor: "Bayou Threads Co."
	},
	{
		id: "v3",
		name: "Souvenir cup 20oz",
		sku: "SOU-CUP-020",
		category: "Souvenirs",
		location: "Gift Shop Floor",
		quantity: 96,
		reorderLevel: 60,
		unitCost: 1.95,
		vendor: "Pelican Novelty Wholesale"
	},
	{
		id: "v4",
		name: "Plush toy alligator 12in",
		sku: "TOY-GAT-012",
		category: "Toys",
		location: "Gift Shop Floor",
		quantity: 22,
		reorderLevel: 30,
		unitCost: 3.4,
		vendor: "Pelican Novelty Wholesale"
	},
	{
		id: "v5",
		name: "Bottled water (24 pack)",
		sku: "DRK-WTR-024",
		category: "Drinks",
		location: "Dock Cooler",
		quantity: 9,
		reorderLevel: 20,
		unitCost: 4.35,
		vendor: "Crescent City Provisions"
	},
	{
		id: "v6",
		name: "Pickle chips (case of 48)",
		sku: "SNK-PKL-048",
		category: "Snacks",
		location: "Gift Shop Stockroom",
		quantity: 3,
		reorderLevel: 6,
		unitCost: 31,
		vendor: "Crescent City Provisions"
	},
	{
		id: "v7",
		name: "Hull cleaner concentrate",
		sku: "BOT-CLN-001",
		category: "Boat Supplies",
		location: "Boat Shed",
		quantity: 7,
		reorderLevel: 5,
		unitCost: 21.5,
		vendor: "Delta Marine Supply"
	},
	{
		id: "v8",
		name: "Marine engine oil 15W-40",
		sku: "BOT-OIL-540",
		category: "Boat Supplies",
		location: "Boat Shed",
		quantity: 2,
		reorderLevel: 4,
		unitCost: 84.5,
		vendor: "Delta Marine Supply"
	},
	{
		id: "v9",
		name: "Bus first-aid kit",
		sku: "BUS-FAK-001",
		category: "Bus Supplies",
		location: "Bus Garage",
		quantity: 4,
		reorderLevel: 3,
		unitCost: 42,
		vendor: "Gulf Coast Safety Depot"
	},
	{
		id: "v10",
		name: "Printer paper (case)",
		sku: "OFF-PPR-001",
		category: "Office Supplies",
		location: "Front Office",
		quantity: 5,
		reorderLevel: 4,
		unitCost: 46,
		vendor: "Crescent City Provisions"
	},
	{
		id: "v11",
		name: "Microfiber towels (24 pack)",
		sku: "MNT-TWL-024",
		category: "Maintenance",
		location: "Boat Shed",
		quantity: 1,
		reorderLevel: 3,
		unitCost: 22,
		vendor: "Delta Marine Supply"
	}
];
var sampleVendors = [
	{
		id: "ven1",
		name: "Bayou Threads Co.",
		contact: "Renée Melancon",
		phone: "(504) 555-0142",
		email: "orders@bayouthreads.example",
		categories: ["Apparel"],
		address: "1820 Magazine St, New Orleans, LA",
		notes: "Two week lead time on custom prints.",
		active: true
	},
	{
		id: "ven2",
		name: "Delta Marine Supply",
		contact: "Curtis Arceneaux",
		phone: "(985) 555-0119",
		email: "sales@deltamarine.example",
		categories: ["Boat Supplies", "Maintenance"],
		address: "77 Harbor Rd, Houma, LA",
		notes: "Net 30 terms on the shop account.",
		active: true
	},
	{
		id: "ven3",
		name: "Crescent City Provisions",
		contact: "Yvette Naquin",
		phone: "(504) 555-0177",
		email: "hello@ccprovisions.example",
		categories: [
			"Snacks",
			"Drinks",
			"Office Supplies"
		],
		address: "4400 Tchoupitoulas St, New Orleans, LA",
		notes: "Delivers Tuesdays and Fridays.",
		active: true
	},
	{
		id: "ven4",
		name: "Pelican Novelty Wholesale",
		contact: "Dane Pitre",
		phone: "(504) 555-0163",
		email: "wholesale@pelicannovelty.example",
		categories: ["Toys", "Souvenirs"],
		address: "912 Canal St, New Orleans, LA",
		notes: "Minimum order of $250.",
		active: true
	},
	{
		id: "ven5",
		name: "Gulf Coast Safety Depot",
		contact: "Marisol Trahan",
		phone: "(228) 555-0188",
		email: "support@gulfsafety.example",
		categories: ["Bus Supplies", "Maintenance"],
		address: "301 Beach Blvd, Gulfport, MS",
		notes: "Handles annual extinguisher inspections.",
		active: true
	},
	{
		id: "ven6",
		name: "Atchafalaya Print Shop",
		contact: "Louis Hebert",
		phone: "(337) 555-0155",
		email: "print@atchprint.example",
		categories: ["Office Supplies", "Souvenirs"],
		address: "55 Levee Rd, Breaux Bridge, LA",
		notes: "Seasonal only, currently inactive.",
		active: false
	}
];
var sampleTeam = [
	{
		id: "t1",
		name: "Camille Fontenot",
		email: "camille@swamptours.example",
		role: "Administrator",
		department: "Operations",
		active: true
	},
	{
		id: "t2",
		name: "Marcelle Doucet",
		email: "marcelle@swamptours.example",
		role: "Employee",
		department: "Gift Shop",
		active: true
	},
	{
		id: "t3",
		name: "Thibault Rousseau",
		email: "thibault@swamptours.example",
		role: "Employee",
		department: "Boats",
		active: true
	},
	{
		id: "t4",
		name: "Odette Landry",
		email: "odette@swamptours.example",
		role: "Manager",
		department: "Maintenance",
		active: true
	},
	{
		id: "t5",
		name: "Ainsley Boudreaux",
		email: "ainsley@swamptours.example",
		role: "Employee",
		department: "Operations",
		active: true
	},
	{
		id: "t6",
		name: "Beau Guidry",
		email: "beau@swamptours.example",
		role: "Manager",
		department: "Office",
		active: true
	},
	{
		id: "t7",
		name: "Jules Prejean",
		email: "jules@swamptours.example",
		role: "Employee",
		department: "Buses",
		active: false
	}
];
var defaultSettings = {
	companyName: "Swamp Purchasing",
	logoPreview: null,
	currency: "USD",
	approvalManager: "Camille Fontenot",
	poFormat: "SP-YYYY-####",
	notifyOnSubmit: true,
	notifyOnDecision: true,
	notifyLowStock: false,
	appearance: "Light"
};
var currency = (n) => new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD"
}).format(n || 0);
var shortDate = (iso) => {
	if (!iso) return "—";
	const d = /* @__PURE__ */ new Date(iso + (iso.length === 10 ? "T12:00:00" : ""));
	if (Number.isNaN(d.getTime())) return iso;
	return d.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric"
	});
};
var dateTime = (iso) => {
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return iso;
	return d.toLocaleString("en-US", {
		month: "short",
		day: "numeric",
		hour: "numeric",
		minute: "2-digit"
	});
};
var todayISO = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
var uid = () => Math.random().toString(36).slice(2, 10);
var Ctx = (0, import_react.createContext)(null);
var entry = (actor, message) => ({
	id: uid(),
	at: (/* @__PURE__ */ new Date()).toISOString(),
	actor,
	message
});
function AppStateProvider({ children }) {
	const [loggedIn, setLoggedIn] = (0, import_react.useState)(false);
	const [requests, setRequests] = (0, import_react.useState)(sampleRequests);
	const [inventory, setInventory] = (0, import_react.useState)(sampleInventory);
	const [vendors, setVendors] = (0, import_react.useState)(sampleVendors);
	const [team, setTeam] = (0, import_react.useState)(sampleTeam);
	const [settings, setSettings] = (0, import_react.useState)(defaultSettings);
	const currentUser = settings.approvalManager;
	const login = (0, import_react.useCallback)((u, p) => {
		const ok = u.trim().toLowerCase() === "admin" && p === "admin";
		if (ok) setLoggedIn(true);
		return ok;
	}, []);
	const logout = (0, import_react.useCallback)(() => setLoggedIn(false), []);
	const nextPoNumber = (0, import_react.useCallback)(() => {
		const nums = requests.map((r) => Number.parseInt(r.poNumber.split("-").pop() ?? "0", 10)).filter((n) => !Number.isNaN(n));
		const next = (nums.length ? Math.max(...nums) : 0) + 1;
		return `SP-${(/* @__PURE__ */ new Date()).getFullYear()}-${String(next).padStart(4, "0")}`;
	}, [requests]);
	const addRequest = (0, import_react.useCallback)((r) => {
		setRequests((prev) => [r, ...prev]);
	}, []);
	const updateRequest = (0, import_react.useCallback)((id, patch, activity) => {
		setRequests((prev) => prev.map((r) => r.id === id ? {
			...r,
			...patch,
			activity: activity ? [...r.activity, entry(currentUser, activity)] : r.activity
		} : r));
	}, [currentUser]);
	const deleteRequest = (0, import_react.useCallback)((id) => {
		setRequests((prev) => prev.filter((r) => r.id !== id));
	}, []);
	const duplicateRequest = (0, import_react.useCallback)((id) => {
		const src = requests.find((r) => r.id === id);
		if (!src) return void 0;
		const copy = {
			...src,
			id: uid(),
			poNumber: nextPoNumber(),
			title: `${src.title} (copy)`,
			status: "Draft",
			requestDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
			receipt: null,
			denialReason: void 0,
			managerNote: void 0,
			decidedAt: void 0,
			items: src.items.map((i) => ({
				...i,
				id: uid()
			})),
			activity: [entry(currentUser, "Duplicated from " + src.poNumber)]
		};
		setRequests((prev) => [copy, ...prev]);
		return copy;
	}, [
		requests,
		nextPoNumber,
		currentUser
	]);
	const setStatus = (0, import_react.useCallback)((id, status, extra) => {
		const messages = {
			Draft: "Moved back to draft",
			"Pending Approval": "Submitted for approval",
			Approved: "Approved the request",
			Denied: "Denied the request",
			Purchased: "Marked as purchased",
			Completed: "Marked as completed"
		};
		updateRequest(id, {
			status,
			...extra
		}, messages[status]);
	}, [updateRequest]);
	const setReceipt = (0, import_react.useCallback)((id, receipt) => {
		updateRequest(id, { receipt }, receipt ? "Attached a receipt" : "Removed the receipt");
	}, [updateRequest]);
	const value = (0, import_react.useMemo)(() => ({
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
		updateInventory: (id, patch) => setInventory((p) => p.map((x) => x.id === id ? {
			...x,
			...patch
		} : x)),
		deleteInventory: (id) => setInventory((p) => p.filter((x) => x.id !== id)),
		addVendor: (v) => setVendors((p) => [v, ...p]),
		updateVendor: (id, patch) => setVendors((p) => p.map((x) => x.id === id ? {
			...x,
			...patch
		} : x)),
		deleteVendor: (id) => setVendors((p) => p.filter((x) => x.id !== id)),
		addMember: (m) => setTeam((p) => [m, ...p]),
		updateMember: (id, patch) => setTeam((p) => p.map((x) => x.id === id ? {
			...x,
			...patch
		} : x)),
		deleteMember: (id) => setTeam((p) => p.filter((x) => x.id !== id)),
		updateSettings: (patch) => setSettings((p) => ({
			...p,
			...patch
		}))
	}), [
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
		setReceipt
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value,
		children
	});
}
function useApp() {
	const ctx = (0, import_react.useContext)(Ctx);
	if (!ctx) throw new Error("useApp must be used inside AppStateProvider");
	return ctx;
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");
var Label = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
	ref,
	className: cn(labelVariants(), className),
	...props
}));
Label.displayName = Root.displayName;
function GatorMark({ className = "h-9 w-9" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 48 48",
		className,
		role: "img",
		"aria-label": "Swamp Purchasing logo",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "24",
				cy: "24",
				r: "23",
				fill: "currentColor",
				opacity: "0.14"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M6 30c5 0 7-3 12-3s6 3 11 3 5-2 9-2",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2.2",
				strokeLinecap: "round",
				opacity: "0.55"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M9 27c2.5-1.6 5-4.4 8.5-4.4 2.6 0 3.6 1.4 6.1 1.4 3.6 0 5.4-3.6 9.4-3.6 3.4 0 5.3 2.1 7.6 3.2-1.1 2.3-3.6 3.6-6.6 3.6-2.9 0-4.1-1-6.4-1-3 0-4.6 2.2-8.6 2.2-4 0-7-.3-10-1.4Z",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "30.5",
				cy: "22.4",
				r: "1.5",
				fill: "currentColor",
				opacity: "0.35"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M13 21.5c1.2-1.1 2.4-1.6 3.7-1.7M20 20.6c1.1-1 2.1-1.5 3.3-1.6",
				stroke: "currentColor",
				strokeWidth: "1.8",
				strokeLinecap: "round",
				opacity: "0.6"
			})
		]
	});
}
//#endregion
export { buttonVariants as a, dateTime as c, uid as d, useApp as f, Label as i, shortDate as l, Button as n, cn as o, GatorMark as r, currency as s, AppStateProvider as t, todayISO as u };
