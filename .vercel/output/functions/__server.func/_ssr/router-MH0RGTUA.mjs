import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { f as useApp, i as Label, n as Button, r as GatorMark, t as AppStateProvider } from "./brand-DNQH-sud.mjs";
import { t as Input } from "./input-gZ9566aD.mjs";
import { C as LogIn, O as Eye, k as EyeOff } from "../_libs/lucide-react.mjs";
import { t as Checkbox } from "./checkbox-DATawYXA.mjs";
import { c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, m as createFileRoute, p as lazyRouteComponent, s as Scripts, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
import { t as Route$7 } from "./requests.index-elGVBxXa.mjs";
import { t as Route$8 } from "./requests.new-DMGLMKnC.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-MH0RGTUA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoginScreen() {
	const { login } = useApp();
	const [username, setUsername] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [show, setShow] = (0, import_react.useState)(false);
	const [remember, setRemember] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const submit = (e) => {
		e.preventDefault();
		if (!username.trim() || !password) {
			setError("Please enter both your username and password.");
			return;
		}
		if (!login(username, password)) {
			setError("That username and password did not match. Try admin / admin.");
			return;
		}
		setError("");
		toast.success("Welcome back to Swamp Purchasing");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "flex min-h-screen items-center justify-center bg-primary px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex flex-col items-center text-center text-primary-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gold",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GatorMark, { className: "h-16 w-16" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 text-3xl font-semibold",
						children: "Swamp Purchasing"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm opacity-80",
						children: "Purchase requests and approvals for the tour crew"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "card-surface space-y-5 p-6 sm:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "username",
							className: "text-base",
							children: "Username"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "username",
							value: username,
							autoComplete: "username",
							onChange: (e) => setUsername(e.target.value),
							placeholder: "admin",
							className: "h-12 text-base"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "password",
							className: "text-base",
							children: "Password"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "password",
								type: show ? "text" : "password",
								value: password,
								autoComplete: "current-password",
								onChange: (e) => setPassword(e.target.value),
								placeholder: "admin",
								className: "h-12 pr-12 text-base"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShow((s) => !s),
								"aria-label": show ? "Hide password" : "Show password",
								className: "absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-2 text-muted-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
								children: show ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-5 w-5" })
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							id: "remember",
							checked: remember,
							onCheckedChange: (v) => setRemember(Boolean(v))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "remember",
							className: "text-sm font-normal",
							children: "Remember me on this device"
						})]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "rounded-lg bg-destructive/10 p-3 text-sm text-destructive",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						size: "lg",
						className: "h-12 w-full text-base",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "mr-2 h-5 w-5" }), " Sign in"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-center text-xs text-muted-foreground",
						children: [
							"Demo sign in — username ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold",
								children: "admin"
							}),
							", password",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold",
								children: "admin"
							})
						]
					})
				]
			})]
		})
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		console.error("Route boundary error:", error);
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$6 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Swamp Purchasing — Purchase Orders for Tour Crews" },
			{
				name: "description",
				content: "Submit, approve, and track purchase requests for a New Orleans boat tour company."
			},
			{
				name: "author",
				content: "Swamp Purchasing"
			},
			{
				property: "og:title",
				content: "Swamp Purchasing"
			},
			{
				property: "og:description",
				content: "Simple purchase requests and approvals for small tour operations."
			},
			{
				property: "og:site_name",
				content: "Swamp Purchasing"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Karla:wght@400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function Gate() {
	const { loggedIn } = useApp();
	if (!loggedIn) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoginScreen, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
}
function RootComponent() {
	const { queryClient } = Route$6.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppStateProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gate, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			position: "top-center",
			richColors: true
		})] })
	});
}
var $$splitComponentImporter$5 = () => import("./routes-xDjaML3j.mjs");
var Route$5 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Dashboard — Swamp Purchasing" },
		{
			name: "description",
			content: "Pending approvals, spending, and low stock at a glance for the swamp tour crew."
		},
		{
			property: "og:title",
			content: "Swamp Purchasing Dashboard"
		},
		{
			property: "og:description",
			content: "Pending approvals, spending, and low stock at a glance."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./inventory-D-ht4B3_.mjs");
var Route$4 = createFileRoute("/inventory")({
	head: () => ({ meta: [
		{ title: "Inventory — Swamp Purchasing" },
		{
			name: "description",
			content: "Gift shop and operations stock levels with low-stock alerts and reorder actions."
		},
		{
			property: "og:title",
			content: "Inventory"
		},
		{
			property: "og:description",
			content: "Track stock on hand and reorder levels."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./reports-YD1hqKtw.mjs");
var Route$3 = createFileRoute("/reports")({
	head: () => ({ meta: [
		{ title: "Reports — Swamp Purchasing" },
		{
			name: "description",
			content: "Spending by month, department, and category plus approval rates for the crew."
		},
		{
			property: "og:title",
			content: "Purchasing Reports"
		},
		{
			property: "og:description",
			content: "Spending and approval reporting for tour operations."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./settings-BiYw_Jxs.mjs");
var Route$2 = createFileRoute("/settings")({
	head: () => ({ meta: [
		{ title: "Settings — Swamp Purchasing" },
		{
			name: "description",
			content: "Company name, logo, currency, approval manager, and PO numbering preferences."
		},
		{
			property: "og:title",
			content: "Settings"
		},
		{
			property: "og:description",
			content: "Company and purchasing preferences."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./team-DbQxZPQT.mjs");
var Route$1 = createFileRoute("/team")({
	head: () => ({ meta: [
		{ title: "Team — Swamp Purchasing" },
		{
			name: "description",
			content: "Employees, managers, and administrators who submit and approve purchases."
		},
		{
			property: "og:title",
			content: "Team"
		},
		{
			property: "og:description",
			content: "Manage who can submit and approve purchases."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./vendors-BHWQZevo.mjs");
var Route = createFileRoute("/vendors")({
	head: () => ({ meta: [
		{ title: "Vendors — Swamp Purchasing" },
		{
			name: "description",
			content: "Suppliers for apparel, souvenirs, snacks, boat parts, and bus safety gear."
		},
		{
			property: "og:title",
			content: "Vendors"
		},
		{
			property: "og:description",
			content: "Manage the suppliers your crew orders from."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$5.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$6
});
var InventoryRoute = Route$4.update({
	id: "/inventory",
	path: "/inventory",
	getParentRoute: () => Route$6
});
var ReportsRoute = Route$3.update({
	id: "/reports",
	path: "/reports",
	getParentRoute: () => Route$6
});
var SettingsRoute = Route$2.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => Route$6
});
var TeamRoute = Route$1.update({
	id: "/team",
	path: "/team",
	getParentRoute: () => Route$6
});
var VendorsRoute = Route.update({
	id: "/vendors",
	path: "/vendors",
	getParentRoute: () => Route$6
});
var RequestsIndexRoute = Route$7.update({
	id: "/requests/",
	path: "/requests/",
	getParentRoute: () => Route$6
});
var rootRouteChildren = {
	IndexRoute,
	InventoryRoute,
	ReportsRoute,
	SettingsRoute,
	TeamRoute,
	VendorsRoute,
	RequestsNewRoute: Route$8.update({
		id: "/requests/new",
		path: "/requests/new",
		getParentRoute: () => Route$6
	}),
	RequestsIndexRoute
};
var routeTree = Route$6._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
