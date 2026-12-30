export const missing = "Not available";
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
});
const date = new Intl.DateTimeFormat("en-IN", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

export function formatDate(value?: string | null) {
  const time = Date.parse(value ?? "");
  return Number.isFinite(time) ? date.format(time) : missing;
}

export function formatCapital(value?: number | null, compact = false) {
  if (typeof value !== "number" || !Number.isFinite(value)) return missing;
  if (compact && value >= 100000) {
    const crore = value >= 10000000;
    const amount = value / (crore ? 10000000 : 100000);
    return "₹" + amount.toLocaleString("en-IN", {maximumFractionDigits: 2}) + (crore ? " crore" : " lakh");
  }
  return currency.format(value);
}

export function initials(name: string) {
  return name.trim().split(/\s+/).slice(0,2).map(word => word[0]).join("");
}

export function companyHref(id: string, search = "") {
  return "/company/" + encodeURIComponent(id) + (search ? "?search=" + encodeURIComponent(search) : "");
}
