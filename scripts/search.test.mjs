import test from "node:test";
import assert from "node:assert/strict";
import data from "../src/lib/companies.json" with { type: "json" };
import { createSearch, refine } from "../src/lib/search.ts";
import { historyEntries, recordSearch } from "../src/lib/storage.ts";

const { search, suggest } = createSearch(data);
const first = data[0];
test("every registered name ranks with its exact matches, including shared names", () => {
  for (const company of data) {
    const hits = search(company.name);
    assert.equal(hits[0].company.name, company.name);
    assert.ok(hits.some(hit => hit.rank === 1 && hit.company === company));
  }
});
test("every supplied former name retrieves its company", () => {
  for (const company of data.filter(c => c.old_name)) {
    assert.ok(search(company.old_name).some(hit => hit.company === company && hit.rank <= 3));
  }
});
const hasFirst = (q) => search(q).some((r) => r.company === first);

test("every CIN resolves to exactly its record", () => {
  for (const row of data) {
    const results = search(row.company_number.toLowerCase());
    assert.equal(results.length, 1);
    assert.equal(results[0].company, row);
    assert.equal(results[0].rank, 0);
  }
});
test("exact registered name", () => assert.equal(search(first.name)[0].rank, 1));
test("lowercase name", () => assert.equal(search(first.name.toLowerCase())[0].rank, 1));
test("partial name", () => assert.ok(hasFirst("andika")));
test("legal suffix normalization", () => {
  assert.equal(search("Chandika Textiles Pvt Ltd")[0].rank, 2);
  assert.ok(!hasFirst("Chandika Textiles Limited"));
  assert.equal(search("Bluepeak Infra India Ltd")[0].rank, 2);
});
test("former name", () => {
  const hit = search("Everline Foods Private Limited").find((r) => r.company === data[3]);
  assert.equal(hit.field, "old_name");
  assert.equal(hit.rank, 3);
});
test("typo", () => assert.equal(search("Chandkia Textiles")[0].rank, 7));
test("multi-word tokens", () => assert.ok(hasFirst("textiles chand")));
test("punctuation and whitespace", () => assert.ok(hasFirst("  Chandika,   Textiles  Pvt. Ltd. ")));
test("adjacent dotted suffixes and punctuation", () => {
  assert.equal(search("Chandika.Textiles Pvt.Ltd.")[0].rank, 2);
});
test("ranking tiers and deterministic ties", () => {
  const hits = search("Vasundhra");
  assert.ok(hits.some((h) => h.rank === 4) && hits.some((h) => h.rank === 6));
  assert.ok(hits.every((hit, i) => i === 0 || hits[i - 1].rank <= hit.rank));
  assert.deepEqual(hits, createSearch(data.slice().reverse()).search("Vasundhra"));
});
test("initials", () => assert.ok(hasFirst("C.T.P.L.")));
test("meaningless input", () => {
  assert.deepEqual(search("qqqzx999"), []);
  assert.equal(suggest("qqqzx999"), undefined);
});
test("short queries avoid internal suffix matches", () => assert.ok(search("Va").length < 60));
test("invalid CIN and preview-only prefixes", () => {
  assert.deepEqual(search("U63241UP2023PTC999999"), []);
  assert.deepEqual(search("U63241"), []);
  assert.ok(search("U63241", true).length);
});
test("empty input", () => assert.deepEqual(search("  ... "), []));
test("close suggestion without query replacement", () => {
  assert.deepEqual(search("Xirnax"), []);
  assert.equal(suggest("Xirnax"), "Girnar");
});
test("anchored two-edit queries return results without accepting a suggestion", () => {
  assert.match(search("Devxri")[0].company.name, /^Devgiri /);
});
test("fuzzy results support combined filters and sorting without changing relevance order", () => {
  const hits = search("Vasundra");
  assert.ok(hits.length > 15);
  const params = new URLSearchParams("status=Active&state=Karnataka&from=1986&to=2025&min=1000000&max=50000000&sort=high");
  const selected = refine(hits, params);
  assert.ok(selected.length > 1);
  assert.deepEqual(selected.map(r => r.company), refine(search("Vasundhra"), params).map(r => r.company));
  assert.deepEqual(search("Vasundra", true).slice(0,6), hits.slice(0,6));
});
test("AND across categories, OR within, inclusive bounds", () => {
  const params = new URLSearchParams(
    "status=Active&status=Strike+Off&state=Karnataka&state=Uttar+Pradesh&from=1990&to=2023&min=1000000&max=20000000",
  );
  const hits = search("Private");
  const expected = hits.filter(
    ({ company: c }) =>
      ["Active", "Strike Off"].includes(c.status) &&
      ["Karnataka", "Uttar Pradesh"].includes(c.state) &&
      c.incorporated >= "1990" &&
      c.incorporated < "2024" &&
      c.paid_up_capital_inr >= 1000000 &&
      c.paid_up_capital_inr <= 20000000,
  );
  assert.ok(expected.length);
  assert.deepEqual(refine(hits, params), expected);
});
test("all sort directions preserve filtered membership and original ranking", () => {
  const hits = search("India");
  const before = hits.slice();
  for (const [sort, key, dir] of [
    ["az", "name", 1],
    ["za", "name", -1],
    ["high", "paid_up_capital_inr", -1],
    ["low", "paid_up_capital_inr", 1],
    ["oldest", "incorporated", 1],
    ["newest", "incorporated", -1],
  ]) {
    const sorted = refine(hits, new URLSearchParams("status=Active&sort=" + sort));
    assert.equal(sorted.length, hits.filter((r) => r.company.status === "Active").length);
    for (let i = 1; i < sorted.length; i++) {
      const a = sorted[i - 1].company[key],
        b = sorted[i].company[key];
      assert.ok((typeof a === "string" ? a.localeCompare(b, "en") : a - b) * dir <= 0);
    }
  }
  assert.deepEqual(hits, before);
});
test("deduplicate CINs, not registered names", () => {
  const index = createSearch([...data, ...data]);
  assert.equal(index.search("Limited").length, 600);
});
test("history migrates strings, caps entries and deduplicates", () => {
  let stored = JSON.stringify(["Previous"]);
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: () => stored,
      setItem: (_, value) => {
        stored = value;
      },
    },
  });
  assert.equal(historyEntries()[0].query, "Previous");
  for (let i = 0; i < 60; i++) recordSearch("Search " + i);
  recordSearch(" search 30 ");
  recordSearch("  ");
  const entries = historyEntries();
  assert.equal(entries.length, 50);
  assert.equal(entries[0].query, "search 30");
  assert.ok(entries[0].timestamp > 0);
  assert.equal(entries.filter((e) => e.query.toLowerCase() === "search 30").length, 1);
});
