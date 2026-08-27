import { m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/requests.new-DMGLMKnC.js
var $$splitComponentImporter = () => import("./requests.new-EFt6oPEn.mjs");
var Route = createFileRoute("/requests/new")({
	validateSearch: (search) => ({
		edit: typeof search["edit"] === "string" ? search["edit"] : void 0,
		item: typeof search["item"] === "string" ? search["item"] : void 0
	}),
	head: () => ({ meta: [
		{ title: "New Purchase Request — Swamp Purchasing" },
		{
			name: "description",
			content: "Create a purchase request with itemized costs, vendor, and needed-by date."
		},
		{
			property: "og:title",
			content: "New Purchase Request"
		},
		{
			property: "og:description",
			content: "Create a purchase request in a few steps."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
