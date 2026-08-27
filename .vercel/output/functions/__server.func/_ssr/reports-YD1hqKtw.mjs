import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { f as useApp, i as Label, l as shortDate, n as Button, s as currency } from "./brand-DNQH-sud.mjs";
import { t as Input } from "./input-gZ9566aD.mjs";
import { m as Printer } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./app-shell-pF-zI3xI.mjs";
import { a as requestTotal, i as REQUEST_STATUSES, n as DEPARTMENTS, t as CATEGORIES } from "./types-BazsrAhQ.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DaS0oU0Y.mjs";
import { a as XAxis, c as Bar, d as ResponsiveContainer, f as Tooltip, i as YAxis, l as Pie, n as BarChart, o as Line, r as LineChart, s as CartesianGrid, t as PieChart, u as Cell } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reports-YD1hqKtw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var COLORS = [
	"var(--chart-1)",
	"var(--chart-2)",
	"var(--chart-3)",
	"var(--chart-4)",
	"var(--chart-5)"
];
var chartTooltip = {
	borderRadius: 12,
	border: "1px solid var(--border)",
	background: "var(--card)"
};
function Panel({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "card-surface p-5 sm:p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mb-4 text-xl font-semibold",
			children: title
		}), children]
	});
}
function ReportsPage() {
	const { requests } = useApp();
	const [from, setFrom] = (0, import_react.useState)("");
	const [to, setTo] = (0, import_react.useState)("");
	const [department, setDepartment] = (0, import_react.useState)("all");
	const [category, setCategory] = (0, import_react.useState)("all");
	const [status, setStatus] = (0, import_react.useState)("all");
	const filtered = (0, import_react.useMemo)(() => requests.filter((r) => {
		if (from && r.requestDate < from) return false;
		if (to && r.requestDate > to) return false;
		if (department !== "all" && r.department !== department) return false;
		if (category !== "all" && r.category !== category) return false;
		if (status !== "all" && r.status !== status) return false;
		return true;
	}), [
		requests,
		from,
		to,
		department,
		category,
		status
	]);
	const spendable = filtered.filter((r) => r.status !== "Denied" && r.status !== "Draft");
	const byMonth = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		spendable.forEach((r) => {
			const key = r.requestDate.slice(0, 7);
			map.set(key, (map.get(key) ?? 0) + requestTotal(r));
		});
		return [...map.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => ({
			name: (/* @__PURE__ */ new Date(k + "-01T12:00:00")).toLocaleDateString("en-US", {
				month: "short",
				year: "2-digit"
			}),
			value: Math.round(v)
		}));
	}, [spendable]);
	const group = (key) => {
		const map = /* @__PURE__ */ new Map();
		spendable.forEach((r) => map.set(r[key], (map.get(r[key]) ?? 0) + requestTotal(r)));
		return [...map.entries()].map(([name, value]) => ({
			name,
			value: Math.round(value)
		})).sort((a, b) => b.value - a.value);
	};
	const byDepartment = (0, import_react.useMemo)(() => group("department"), [spendable]);
	const byCategory = (0, import_react.useMemo)(() => group("category"), [spendable]);
	const byStatus = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		filtered.forEach((r) => map.set(r.status, (map.get(r.status) ?? 0) + 1));
		return [...map.entries()].map(([name, value]) => ({
			name,
			value
		}));
	}, [filtered]);
	const byEmployee = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		filtered.forEach((r) => {
			const cur = map.get(r.requester) ?? {
				count: 0,
				total: 0
			};
			map.set(r.requester, {
				count: cur.count + 1,
				total: cur.total + requestTotal(r)
			});
		});
		return [...map.entries()].map(([name, v]) => ({
			name,
			...v
		})).sort((a, b) => b.total - a.total);
	}, [filtered]);
	const decided = filtered.filter((r) => [
		"Approved",
		"Denied",
		"Purchased",
		"Completed"
	].includes(r.status));
	const approvedCount = decided.filter((r) => r.status !== "Denied").length;
	const approvalRate = decided.length ? Math.round(approvedCount / decided.length * 100) : 0;
	const avgApprovalDays = (0, import_react.useMemo)(() => {
		const times = filtered.filter((r) => r.decidedAt).map((r) => (new Date(r.decidedAt).getTime() - (/* @__PURE__ */ new Date(r.requestDate + "T12:00:00")).getTime()) / 864e5).filter((d) => d >= 0);
		if (!times.length) return "—";
		return `${(times.reduce((a, b) => a + b, 0) / times.length).toFixed(1)} days`;
	}, [filtered]);
	const outstanding = filtered.filter((r) => (r.status === "Purchased" || r.status === "Completed") && !r.receipt);
	const totalSpend = spendable.reduce((s, r) => s + requestTotal(r), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Reports",
		description: "How the crew is spending, and how quickly requests get decided.",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			size: "lg",
			variant: "outline",
			onClick: () => window.print(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "mr-1.5 h-5 w-5" }), " Print Report"]
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print card-surface grid gap-3 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "rep-from",
							children: "From date"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "rep-from",
							type: "date",
							className: "h-11",
							value: from,
							onChange: (e) => setFrom(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "rep-to",
							children: "To date"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "rep-to",
							type: "date",
							className: "h-11",
							value: to,
							onChange: (e) => setTo(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "rep-dep",
							children: "Department"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: department,
							onValueChange: setDepartment,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "rep-dep",
								className: "h-11 w-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "All departments"
							}), DEPARTMENTS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: d,
								children: d
							}, d))] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "rep-cat",
							children: "Category"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: category,
							onValueChange: setCategory,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "rep-cat",
								className: "h-11 w-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "All categories"
							}), CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: c,
								children: c
							}, c))] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "rep-status",
							children: "Status"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: status,
							onValueChange: setStatus,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "rep-status",
								className: "h-11 w-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "All statuses"
							}), REQUEST_STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: s,
								children: s
							}, s))] })]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Estimated spend",
						value: currency(totalSpend)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Approval rate",
						value: `${approvalRate}%`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Average approval time",
						value: avgApprovalDays
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Outstanding receipts",
						value: String(outstanding.length)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-6 xl:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Estimated spending by month",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-72",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
									data: byMonth,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
											stroke: "var(--border)",
											vertical: false
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
											dataKey: "name",
											tick: { fontSize: 12 }
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
											tick: { fontSize: 12 },
											width: 64
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
											formatter: (v) => currency(v),
											contentStyle: chartTooltip
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
											type: "monotone",
											dataKey: "value",
											stroke: "var(--chart-1)",
											strokeWidth: 3,
											dot: { r: 4 }
										})
									]
								})
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Spending by department",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-72",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
									data: byDepartment,
									layout: "vertical",
									margin: { left: 24 },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
											type: "number",
											tick: { fontSize: 12 }
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
											type: "category",
											dataKey: "name",
											width: 90,
											tick: { fontSize: 12 }
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
											formatter: (v) => currency(v),
											contentStyle: chartTooltip
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
											dataKey: "value",
											fill: "var(--chart-2)",
											radius: [
												0,
												6,
												6,
												0
											]
										})
									]
								})
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Spending by category",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-72",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
									data: byCategory,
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
											width: 64
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
											formatter: (v) => currency(v),
											contentStyle: chartTooltip
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
											dataKey: "value",
											fill: "var(--chart-4)",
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
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
						title: "Requests by status",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-72",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: "100%",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
									data: byStatus,
									dataKey: "value",
									nameKey: "name",
									outerRadius: 95,
									isAnimationActive: false,
									label: (e) => `${e.name} (${e.value})`,
									children: byStatus.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: COLORS[i % COLORS.length] }, i))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: chartTooltip })] })
							})
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-6 xl:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Requests by employee",
					children: byEmployee.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground",
						children: "No requests in this range."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: byEmployee.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: e.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: [e.count, " requests"]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold",
								children: currency(e.total)
							})]
						}, e.name))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
					title: "Outstanding receipts",
					children: outstanding.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground",
						children: "Every purchase has a receipt attached."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: outstanding.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-3 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate font-medium",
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
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold",
								children: currency(requestTotal(r))
							})]
						}, r.id))
					})
				})]
			})
		]
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "card-surface p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-2xl font-semibold",
			children: value
		})]
	});
}
//#endregion
export { ReportsPage as component };
