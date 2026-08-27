import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { f as useApp, i as Label, n as Button, r as GatorMark } from "./brand-DNQH-sud.mjs";
import { t as Input } from "./input-gZ9566aD.mjs";
import { E as ImagePlus, i as Trash2 } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./app-shell-pF-zI3xI.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DaS0oU0Y.mjs";
import { t as Switch } from "./switch-DkZjX-Gn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-BiYw_Jxs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Card({ title, description, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "card-surface p-5 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-semibold",
				children: title
			}),
			description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: description
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 space-y-4",
				children
			})
		]
	});
}
function SettingsPage() {
	const { settings, updateSettings, team } = useApp();
	const fileRef = (0, import_react.useRef)(null);
	const managers = team.filter((m) => m.role !== "Employee" && m.active);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Settings",
		description: "Preferences for how purchasing works here.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					title: "Company",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "company",
							children: "Company name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "company",
							className: "h-11",
							value: settings.companyName,
							onChange: (e) => updateSettings({ companyName: e.target.value })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Company logo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border border-border bg-muted/40 text-primary",
									children: settings.logoPreview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: settings.logoPreview,
										alt: "Company logo preview",
										className: "h-full w-full object-cover"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GatorMark, { className: "h-12 w-12" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "outline",
										onClick: () => fileRef.current?.click(),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "mr-1.5 h-4 w-4" }), " Choose image"]
									}), settings.logoPreview ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "ghost",
										onClick: () => {
											updateSettings({ logoPreview: null });
											toast.success("Logo cleared");
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "mr-1.5 h-4 w-4" }), " Remove"]
									}) : null]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									ref: fileRef,
									type: "file",
									accept: "image/*",
									className: "hidden",
									onChange: (e) => {
										const f = e.target.files?.[0];
										if (!f) return;
										updateSettings({ logoPreview: URL.createObjectURL(f) });
										toast.success("Logo preview updated");
									}
								})
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					title: "Purchasing",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "currency",
								children: "Currency"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: settings.currency,
								onValueChange: (v) => updateSettings({ currency: v }),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									id: "currency",
									className: "h-11 w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "USD",
									children: "USD — US Dollar"
								}) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "manager",
								children: "Default approval manager"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: settings.approvalManager,
								onValueChange: (v) => updateSettings({ approvalManager: v }),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									id: "manager",
									className: "h-11 w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: managers.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
									value: m.name,
									children: [
										m.name,
										" — ",
										m.role
									]
								}, m.id)) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "po",
								children: "Purchase order numbering"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: settings.poFormat,
								onValueChange: (v) => updateSettings({ poFormat: v }),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									id: "po",
									className: "h-11 w-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "SP-YYYY-####",
										children: "SP-YYYY-#### (SP-2026-0148)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "PO-####",
										children: "PO-#### (PO-0148)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "SWAMP-YYYY-###",
										children: "SWAMP-YYYY-### (SWAMP-2026-148)"
									})
								] })]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					title: "Notifications",
					description: "Who gets a nudge when things happen.",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							label: "Email me when a request is submitted",
							checked: settings.notifyOnSubmit,
							onChange: (v) => updateSettings({ notifyOnSubmit: v })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							label: "Email the requester after an approval or denial",
							checked: settings.notifyOnDecision,
							onChange: (v) => updateSettings({ notifyOnDecision: v })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							label: "Alert me when inventory drops below the reorder level",
							checked: settings.notifyLowStock,
							onChange: (v) => updateSettings({ notifyLowStock: v })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Appearance",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "appearance",
							children: "Theme"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: settings.appearance,
							onValueChange: (v) => {
								updateSettings({ appearance: v });
								document.documentElement.classList.toggle("dark", v === "Dark");
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "appearance",
								className: "h-11 w-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "Light",
								children: "Light — warm cream"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "Dark",
								children: "Dark — deep swamp"
							})] })]
						})]
					})
				})
			]
		})
	});
}
function Toggle({ label, checked, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex items-center justify-between gap-4 rounded-xl border border-border p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm font-medium",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
			checked,
			onCheckedChange: onChange
		})]
	});
}
//#endregion
export { SettingsPage as component };
