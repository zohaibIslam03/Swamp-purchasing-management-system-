import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { d as uid, f as useApp, i as Label, n as Button, s as currency, u as todayISO } from "./brand-DNQH-sud.mjs";
import { t as Input } from "./input-gZ9566aD.mjs";
import { f as Save, h as Plus, i as Trash2, t as X, u as Send } from "../_libs/lucide-react.mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./app-shell-pF-zI3xI.mjs";
import { n as Textarea, t as ReceiptDrop } from "./receipt-drop-B6OzwoX2.mjs";
import { n as DEPARTMENTS, r as PRIORITIES, t as CATEGORIES } from "./types-BazsrAhQ.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DaS0oU0Y.mjs";
import { t as Route } from "./requests.new-DMGLMKnC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/requests.new-EFt6oPEn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var emptyDraft = () => ({
	title: "",
	requester: "",
	department: "Gift Shop",
	category: "Apparel",
	priority: "Normal",
	neededBy: "",
	vendor: "",
	purpose: "",
	notes: "",
	items: [{
		id: uid(),
		name: "",
		description: "",
		quantity: 1,
		unitPrice: 0
	}],
	receipt: null
});
var draftFromRequest = (r) => ({
	title: r.title,
	requester: r.requester,
	department: r.department,
	category: r.category,
	priority: r.priority,
	neededBy: r.neededBy,
	vendor: r.vendor,
	purpose: r.purpose,
	notes: r.notes,
	items: r.items.map((i) => ({ ...i })),
	receipt: r.receipt ?? null
});
function Section({ title, hint, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "card-surface p-5 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold",
				children: title
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: hint
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children
			})
		]
	});
}
function RequestForm({ draft, setDraft, onSaveDraft, onSubmit, onCancel, submitLabel = "Submit for Approval" }) {
	const { vendors, team } = useApp();
	const [errors, setErrors] = (0, import_react.useState)([]);
	const total = draft.items.reduce((s, i) => s + i.quantity * i.unitPrice, 0);
	const set = (key, value) => setDraft({
		...draft,
		[key]: value
	});
	const setItem = (id, patch) => setDraft({
		...draft,
		items: draft.items.map((i) => i.id === id ? {
			...i,
			...patch
		} : i)
	});
	const validate = (needsItems) => {
		const e = [];
		if (!draft.title.trim()) e.push("Add a short title so managers know what this is for.");
		if (!draft.requester.trim()) e.push("Choose who is making the request.");
		if (needsItems) {
			if (!draft.neededBy) e.push("Pick the date you need these items by.");
			if (!draft.purpose.trim()) e.push("Explain briefly why this purchase is needed.");
			if (draft.items.filter((i) => i.name.trim() && i.quantity > 0).length === 0) e.push("Add at least one item with a name and a quantity.");
		}
		setErrors(e);
		return e.length === 0;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				title: "Request details",
				hint: "Tell us what you need and who it is for.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "title",
								children: "Request title"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "title",
								className: "h-11",
								value: draft.title,
								placeholder: "Gift shop t-shirt restock",
								onChange: (e) => set("title", e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "requester",
								children: "Requester"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: draft.requester,
								onValueChange: (v) => set("requester", v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									id: "requester",
									className: "h-11 w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Choose a person" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: team.filter((m) => m.active).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: m.name,
									children: m.name
								}, m.id)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "department",
								children: "Department"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: draft.department,
								onValueChange: (v) => set("department", v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									id: "department",
									className: "h-11 w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: DEPARTMENTS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: d,
									children: d
								}, d)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "category",
								children: "Category"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: draft.category,
								onValueChange: (v) => set("category", v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									id: "category",
									className: "h-11 w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: c,
									children: c
								}, c)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "priority",
								children: "Priority"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: draft.priority,
								onValueChange: (v) => set("priority", v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									id: "priority",
									className: "h-11 w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: PRIORITIES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: p,
									children: p
								}, p)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "neededBy",
								children: "Needed by"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "neededBy",
								type: "date",
								className: "h-11",
								value: draft.neededBy,
								onChange: (e) => set("neededBy", e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "vendor",
								children: "Preferred vendor"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: draft.vendor,
								onValueChange: (v) => set("vendor", v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									id: "vendor",
									className: "h-11 w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Choose a vendor" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: vendors.filter((v) => v.active).map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: v.name,
									children: v.name
								}, v.id)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "purpose",
								children: "Why is this needed?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "purpose",
								rows: 3,
								value: draft.purpose,
								placeholder: "We are almost out of adult sizes before the holiday weekend.",
								onChange: (e) => set("purpose", e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "notes",
								children: "Additional notes (optional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "notes",
								rows: 2,
								value: draft.notes,
								onChange: (e) => set("notes", e.target.value)
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				title: "Items to purchase",
				hint: "Line totals and the grand total add up for you.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [draft.items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border bg-muted/30 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-semibold text-muted-foreground",
								children: ["Item ", idx + 1]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "ghost",
								size: "sm",
								disabled: draft.items.length === 1,
								onClick: () => setDraft({
									...draft,
									items: draft.items.filter((i) => i.id !== item.id)
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "mr-1.5 h-4 w-4" }), " Remove"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-12",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5 lg:col-span-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: `n-${item.id}`,
										children: "Item name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: `n-${item.id}`,
										className: "h-11",
										value: item.name,
										onChange: (e) => setItem(item.id, { name: e.target.value })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5 lg:col-span-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: `d-${item.id}`,
										children: "Description"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: `d-${item.id}`,
										className: "h-11",
										value: item.description,
										onChange: (e) => setItem(item.id, { description: e.target.value })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5 lg:col-span-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: `q-${item.id}`,
										children: "Qty"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: `q-${item.id}`,
										type: "number",
										min: 1,
										className: "h-11",
										value: item.quantity,
										onChange: (e) => setItem(item.id, { quantity: Number(e.target.value) || 0 })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5 lg:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: `p-${item.id}`,
										children: "Unit price"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: `p-${item.id}`,
										type: "number",
										min: 0,
										step: "0.01",
										className: "h-11",
										value: item.unitPrice,
										onChange: (e) => setItem(item.id, { unitPrice: Number(e.target.value) || 0 })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5 lg:col-span-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "flex h-11 items-center font-semibold",
										children: currency(item.quantity * item.unitPrice)
									})]
								})
							]
						})]
					}, item.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							onClick: () => setDraft({
								...draft,
								items: [...draft.items, {
									id: uid(),
									name: "",
									description: "",
									quantity: 1,
									unitPrice: 0
								}]
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1.5 h-4 w-4" }), " Add another item"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-primary px-5 py-3 text-primary-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm opacity-80",
									children: "Estimated total"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-2 text-xl font-semibold",
									children: currency(total)
								})
							]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				title: "Receipt or quote",
				hint: "Attach a photo or PDF if you already have one.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptDrop, {
					receipt: draft.receipt,
					onChange: (r) => set("receipt", r),
					label: ""
				})
			}),
			errors.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "alert",
				className: "rounded-xl border border-destructive/40 bg-destructive/10 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold text-destructive",
					children: "Please check the following:"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 list-disc space-y-1 pl-5 text-sm text-destructive",
					children: errors.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: e }, e))
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 sm:flex-row sm:justify-end",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "ghost",
						size: "lg",
						onClick: onCancel,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mr-1.5 h-4 w-4" }), " Cancel"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						size: "lg",
						onClick: () => validate(false) && onSaveDraft(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "mr-1.5 h-4 w-4" }), " Save as Draft"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						size: "lg",
						onClick: () => validate(true) && onSubmit(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "mr-1.5 h-4 w-4" }),
							" ",
							submitLabel
						]
					})
				]
			})
		]
	});
}
function NewRequestPage() {
	const { edit, item } = Route.useSearch();
	const { requests, inventory, addRequest, updateRequest, nextPoNumber, currentUser } = useApp();
	const navigate = useNavigate();
	const existing = edit ? requests.find((r) => r.id === edit) : void 0;
	const [draft, setDraft] = (0, import_react.useState)(() => {
		if (existing) return draftFromRequest(existing);
		const inv = item ? inventory.find((i) => i.id === item) : void 0;
		if (inv) {
			const qty = Math.max(inv.reorderLevel * 2 - inv.quantity, 1);
			return {
				...emptyDraft(),
				title: `Restock ${inv.name}`,
				category: inv.category,
				vendor: inv.vendor,
				purpose: `Stock is down to ${inv.quantity} with a reorder level of ${inv.reorderLevel}.`,
				items: [{
					id: uid(),
					name: inv.name,
					description: `${inv.sku} · ${inv.location}`,
					quantity: qty,
					unitPrice: inv.unitCost
				}]
			};
		}
		return emptyDraft();
	});
	const save = (status) => {
		const items = draft.items.filter((i) => i.name.trim());
		if (existing) {
			updateRequest(existing.id, {
				...draft,
				items: items.length ? items : draft.items,
				status
			}, status === "Draft" ? "Updated the draft" : "Updated and submitted for approval");
			toast.success(status === "Draft" ? "Draft saved" : `${existing.poNumber} sent for approval`);
		} else {
			const po = nextPoNumber();
			const record = {
				id: uid(),
				poNumber: po,
				requestDate: todayISO(),
				status,
				...draft,
				items: items.length ? items : draft.items,
				activity: [{
					id: uid(),
					at: (/* @__PURE__ */ new Date()).toISOString(),
					actor: draft.requester || currentUser,
					message: status === "Draft" ? "Created the request as a draft" : "Submitted for approval"
				}]
			};
			addRequest(record);
			toast.success(status === "Draft" ? `Draft ${po} saved` : `${po} sent for approval`);
		}
		navigate({
			to: "/requests",
			search: { tab: status === "Draft" ? "Draft" : "Pending Approval" }
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: existing ? `Edit ${existing.poNumber}` : "New Purchase Request",
		description: "Fill in what you need and send it to a manager for approval.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestForm, {
			draft,
			setDraft,
			onSaveDraft: () => save("Draft"),
			onSubmit: () => save("Pending Approval"),
			onCancel: () => navigate({
				to: "/requests",
				search: {}
			})
		})
	});
}
//#endregion
export { NewRequestPage as component };
