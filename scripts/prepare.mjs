import { existsSync, readFileSync, writeFileSync } from "node:fs";
import Papa from "papaparse";

const file = ["companies.csv", "companies(1).csv"].find(path => existsSync(path));
if (!file) throw Error("Missing companies.csv or companies(1).csv");
const columns = "company_number,name,old_name,state,incorporated,status,paid_up_capital_inr";
const { data, errors, meta } = Papa.parse(readFileSync(file, "utf8"), {
  header: true, skipEmptyLines: true, delimiter: ","
});
if (meta.fields.join(",") !== columns || errors.length) {
  throw Error(JSON.stringify({ fields: meta.fields, errors }));
}
const issues = [];
const ids = new Set();
if (data.length !== 600) issues.push("Expected 600 rows, found " + data.length);
for (const [index, row] of data.entries()) {
  const id = row.company_number.trim().toUpperCase();
  if (!id || ids.has(id)) issues.push("Missing or duplicate CIN at record " + (index+1) + ": " + id);
  ids.add(id);
  const date = new Date(row.incorporated);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== row.incorporated)
    issues.push(id + ": invalid incorporation date " + row.incorporated);
  if (!row.name.trim() || !row.state.trim() || !row.status.trim())
    issues.push(id + ": missing name, state or status");
  const raw = row.paid_up_capital_inr.trim();
  const amount = Number(raw.replaceAll(",", ""));
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})+,\d{3})(?:\.0+)?$/.test(raw) || !Number.isSafeInteger(amount))
    issues.push(id + ": invalid capital " + raw);
  row.paid_up_capital_inr = amount;
}
if (issues.length) throw Error(issues.join("\n"));
writeFileSync("src/lib/companies.json", JSON.stringify(data) + "\n");
console.log(data.length, "records;", ids.size, "unique CINs;", data.filter(r => !r.old_name).length, "empty former names");
