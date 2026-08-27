import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { c as dateTime, f as useApp, l as shortDate, n as Button, s as currency } from "./brand-DNQH-sud.mjs";
import { F as ClipboardList, L as CircleX, P as Clock, R as CirclePlus, a as ThumbsUp, j as DollarSign, o as ThumbsDown, p as Receipt, r as TriangleAlert, z as CircleCheck } from "../_libs/lucide-react.mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as AppShell } from "./app-shell-pF-zI3xI.mjs";
import { a as requestTotal } from "./types-BazsrAhQ.mjs";
import { f as RequestDetailDialog, p as StatusBadge, r as DenyDialog, t as ApproveDialog, u as PriorityBadge } from "./request-dialogs-BoEgkl2l.mjs";
import { a as XAxis, c as Bar, d as ResponsiveContainer, f as Tooltip, i as YAxis, l as Pie, n as BarChart, t as PieChart, u as Cell } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-xDjaML3j.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CHART_COLORS = [
	"var(--chart-1)",
	"var(--chart-2)",
	"var(--chart-3)",
	"var(--chart-4)",
	"var(--chart-5)"
];
function StatCard({ label, value, icon: Icon, tone = "default" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "card-surface flex items-center gap-4 p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${{
				default: "bg-primary/10 text-primary",
				warning: "bg-warning/20 text-warning-foreground",
				success: "bg-success/15 text-success",
				danger: "bg-destructive/12 text-destructive",
				gold: "bg-gold/20 text-gold-foreground"
			}[tone]}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-6 w-6" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "truncate text-2xl font-semibold",
				children: value
			})]
		})]
	});
}
function Dashboard() {
	const { requests, inventory } = useApp();
	const navigate = useNavigate();
	const [detail, setDetail] = (0, import_react.useState)(null);
	const [approving, setApproving] = (0, import_react.useState)(null);
	const [denying, setDenying] = (0, import_react.useState)(null);
	const pending = requests.filter((r) => r.status === "Pending Approval");
	const approved = requests.filter((r) => r.status === "Approved");
	const denied = requests.filter((r) => r.status === "Denied");
	const receiptsNeeded = requests.filter((r) => (r.status === "Purchased" || r.status === "Completed") && !r.receipt);
	const monthSpend = (0, import_react.useMemo)(() => {
		const now = /* @__PURE__ */ new Date();
		return requests.filter((r) => {
			const d = /* @__PURE__ */ new Date(r.requestDate + "T12:00:00");
			return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear() && r.status !== "Denied" && r.status !== "Draft";
		}).reduce((s, r) => s + requestTotal(r), 0);
	}, [requests]);
	const byCategory = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		requests.filter((r) => r.status !== "Denied" && r.status !== "Draft").forEach((r) => map.set(r.category, (map.get(r.category) ?? 0) + requestTotal(r)));
		return [...map.entries()].map(([name, value]) => ({
			name,
			value: Math.round(value)
		})).sort((a, b) => b.value - a.value);
	}, [requests]);
	const byStatus = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		requests.forEach((r) => map.set(r.status, (map.get(r.status) ?? 0) + 1));
		return [...map.entries()].map(([name, value]) => ({
			name,
			value
		}));
	}, [requests]);
	const lowStock = inventory.filter((i) => i.quantity <= i.reorderLevel);
	const activity = (0, import_react.useMemo)(() => requests.flatMap((r) => r.activity.map((a) => ({
		...a,
		po: r.poNumber
	}))).sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime()).slice(0, 8), [requests]);
	const recent = [...requests].sort((a, b) => b.requestDate.localeCompare(a.requestDate)).slice(0, 5);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Dashboard",
		description: "Everything happening with purchasing right now.",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			size: "lg",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/requests/new",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlus, { className: "mr-1.5 h-5 w-5" }), " Create Purchase Request"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			size: "lg",
			variant: "outline",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/requests",
				search: { tab: "Pending Approval" },
				children: "Review Pending Requests"
			})
		})] }),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Total Requests",
						value: String(requests.length),
						icon: ClipboardList
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Pending Approval",
						value: String(pending.length),
						icon: Clock,
						tone: "warning"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Approved",
						value: String(approved.length),
						icon: CircleCheck,
						tone: "success"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Denied",
						value: String(denied.length),
						icon: CircleX,
						tone: "danger"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "This Month's Estimated Spend",
						value: currency(monthSpend),
						icon: DollarSign,
						tone: "gold"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Receipts Still Needed",
						value: String(receiptsNeeded.length),
						icon: Receipt,
						tone: "warning"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "card-surface mt-6 p-5 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl font-semibold",
						children: "Waiting on your approval"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "rounded-full bg-warning/20 px-3 py-1 text-sm font-semibold text-warning-foreground",
						children: [pending.length, " pending"]
					})]
				}), pending.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-xl bg-muted/50 p-6 text-center text-muted-foreground",
					children: "All caught up — nothing is waiting for a decision."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-3",
					children: pending.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-col gap-3 rounded-xl border border-border p-4 lg:flex-row lg:items-center lg:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold",
									children: r.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriorityBadge, { priority: r.priority })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: [
									r.poNumber,
									" · ",
									r.requester,
									" · ",
									r.department,
									" · needed by",
									" ",
									shortDate(r.neededBy),
									" ·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: currency(requestTotal(r))
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									onClick: () => setDetail(r),
									children: "View"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									className: "bg-success text-success-foreground hover:bg-success/90",
									onClick: () => setApproving(r),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsUp, { className: "mr-1.5 h-4 w-4" }), " Approve"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "destructive",
									onClick: () => setDenying(r),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsDown, { className: "mr-1.5 h-4 w-4" }), " Deny"]
								})
							]
						})]
					}, r.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-6 xl:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "card-surface p-5 sm:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-4 text-xl font-semibold",
						children: "Spending by category"
					}), byCategory.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground",
						children: "No spending recorded yet."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-72 w-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
								data: byCategory,
								margin: {
									left: 4,
									right: 8
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "name",
										tick: { fontSize: 11 },
										interval: 0,
										angle: -25,
										textAnchor: "end",
										height: 70
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										tick: { fontSize: 11 },
										width: 60
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
										formatter: (v) => currency(v),
										contentStyle: {
											borderRadius: 12,
											border: "1px solid var(--border)",
											background: "var(--card)"
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
										dataKey: "value",
										fill: "var(--chart-1)",
										radius: [
											6,
											6,
											0,
											0
										]
									})
								]
							})
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "card-surface p-5 sm:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-4 text-xl font-semibold",
							children: "Requests by status"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-72 w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
									data: byStatus,
									dataKey: "value",
									nameKey: "name",
									innerRadius: 55,
									outerRadius: 95,
									children: byStatus.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: CHART_COLORS[i % CHART_COLORS.length] }, i))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
									borderRadius: 12,
									border: "1px solid var(--border)",
									background: "var(--card)"
								} })] })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 flex flex-wrap gap-3 text-sm",
							children: byStatus.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "h-3 w-3 rounded-full",
										style: { background: CHART_COLORS[i % CHART_COLORS.length] }
									}),
									s.name,
									" (",
									s.value,
									")"
								]
							}, s.name))
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-6 xl:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "card-surface p-5 sm:p-6 xl:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-4 text-xl font-semibold",
						children: "Recent purchase requests"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: recent.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex flex-wrap items-center justify-between gap-3 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "text-left font-medium hover:underline",
								onClick: () => setDetail(r),
								children: r.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: [
									r.poNumber,
									" · ",
									r.requester,
									" · ",
									shortDate(r.requestDate)
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									children: currency(requestTotal(r))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: r.status })]
							})]
						}, r.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "card-surface p-5 sm:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mb-4 flex items-center gap-2 text-xl font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5 text-warning" }), " Low stock"]
					}), lowStock.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground",
						children: "Everything is above its reorder level."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-3",
						children: lowStock.slice(0, 6).map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate font-medium",
									children: i.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-muted-foreground",
									children: [
										i.quantity,
										" on hand · reorder at ",
										i.reorderLevel
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => navigate({
									to: "/requests/new",
									search: { item: i.id }
								}),
								children: "Request"
							})]
						}, i.id))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "card-surface mt-6 p-5 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-4 text-xl font-semibold",
					children: "Recent activity"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "space-y-4",
					children: activity.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-medium",
							children: [
								a.message,
								" — ",
								a.po
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								a.actor,
								" · ",
								dateTime(a.at)
							]
						})] })]
					}, a.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestDetailDialog, {
				request: detail,
				onOpenChange: (o) => !o && setDetail(null),
				onApprove: (r) => {
					setDetail(null);
					setApproving(r);
				},
				onDeny: (r) => {
					setDetail(null);
					setDenying(r);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApproveDialog, {
				request: approving,
				onOpenChange: (o) => !o && setApproving(null)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DenyDialog, {
				request: denying,
				onOpenChange: (o) => !o && setDenying(null)
			})
		]
	});
}
//#endregion
export { Dashboard as component };
