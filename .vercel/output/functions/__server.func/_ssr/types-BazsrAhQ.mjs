//#region node_modules/.nitro/vite/services/ssr/assets/types-BazsrAhQ.js
var REQUEST_STATUSES = [
	"Draft",
	"Pending Approval",
	"Approved",
	"Denied",
	"Purchased",
	"Completed"
];
var PRIORITIES = [
	"Low",
	"Normal",
	"High",
	"Urgent"
];
var DEPARTMENTS = [
	"Gift Shop",
	"Boats",
	"Buses",
	"Maintenance",
	"Office",
	"Operations",
	"Other"
];
var CATEGORIES = [
	"Apparel",
	"Toys",
	"Souvenirs",
	"Snacks",
	"Drinks",
	"Boat Supplies",
	"Bus Supplies",
	"Maintenance",
	"Office Supplies",
	"Other"
];
var requestTotal = (r) => r.items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);
//#endregion
export { requestTotal as a, REQUEST_STATUSES as i, DEPARTMENTS as n, PRIORITIES as r, CATEGORIES as t };
