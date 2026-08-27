import { m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/requests.index-Ci04ekAT.js
var $$splitComponentImporter = () => import("./requests.index-BCDGXHbw.mjs");
var Route = createFileRoute("/requests/")({
	validateSearch: (search) => ({ tab: typeof search["tab"] === "string" ? search["tab"] : void 0 }),
	head: () => ({ meta: [
		{ title: "Purchase Requests — Swamp Purchasing" },
		{
			name: "description",
			content: "Search, filter, approve, deny, and track every purchase request in one place."
		},
		{
			property: "og:title",
			content: "Purchase Requests"
		},
		{
			property: "og:description",
			content: "Track and approve purchase requests."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
