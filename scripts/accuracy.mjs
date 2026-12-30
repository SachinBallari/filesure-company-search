import { writeFileSync } from "node:fs";
import data from "../src/lib/companies.json" with {type:"json"};
import { createSearch, normalize } from "../src/lib/search.ts";

const {search} = createSearch(data);
const cases = [];
function check(kind, query, company, limit = 1) {
  const hits = search(query);
  const preview = search(query,true).slice(0,6);
  const rank = hits.findIndex(r=>r.company === company)+1;
  const suggestion = preview.findIndex(r=>r.company === company)+1;
  const pass = company ? rank>0 && rank<=limit && suggestion===rank : !hits.length && !preview.length;
  cases.push({kind,query,expected:company,actual:hits[0]?.company,rank,suggestion,limit,pass});
}

// Fixed CSV positions chosen across short and long names, sectors and legal forms.
const sample = [1,2,7,9,12,14,18,19,20,23,25,26,27,29,33,40,46,47,48,49,51,52,53,55,65,67,80,85];
const swap = s=>s[0]+s[2]+s[1]+s.slice(3);
const miss = s=>s.slice(0,2)+s.slice(3);
const extra = s=>s.slice(0,3)+s[2]+s.slice(3);
const wrong = s=>s.slice(0,2)+"x"+s.slice(3);
for (const i of sample) {
  const c=data[i], name=c.name;
  const [a,b,...rest]=name.split(" ");
  check("exact", name,c);
  check("CIN",c.company_number.toLowerCase(),c);
  check("abbreviation",name.toLowerCase().replace("private","pvt.").replace("limited","ltd."),c);
  check("punctuation","  "+name.replaceAll(" "," ,   ")+"  ",c);
  check("prefix",name.slice(0,-4),c);
  for (const [kind,change] of Object.entries({miss,extra,wrong,swap})) {
    check(kind,[change(a),b,...rest].join(" "),c);
    check(kind,[a,change(b),...rest].join(" "),c);
  }
  check("multi-word",[wrong(a),swap(b),...rest].join(" "),c,3);
  check("two edits",[wrong(a).slice(0,-1)+"z",b,...rest].join(" "),c,3);
}
for (const c of data.filter(c=>c.old_name).slice(0,15)) {
  check("former",c.old_name,c,3);
  check("former typo",swap(c.old_name),c,3);
}
for(const q of ["qqqzx999","zzzzzz","xyqv","123xyz","U63241UP2023PTC999999","asdfghjkl","xxxx private limited","qwrty","...","","lorem ipsum","zxqz trading"]) check("negative",q,null,0);
const positives=cases.filter(c=>c.expected);
const failed=cases.filter(c=>!c.pass);
const label=c=>c ? c.name+" ("+c.company_number+")" : "—";
const summary={cases:cases.length,companies:new Set(positives.map(c=>c.expected)).size,positive:positives.length,
  top1:positives.filter(c=>c.rank===1).length,top3:positives.filter(c=>c.rank>0&&c.rank<=3).length,
  passed:cases.length-failed.length,failed:failed.length,
  negativePassed:cases.filter(c=>!c.expected&&c.pass).length};
console.log(summary);
for(const kind of new Set(cases.map(c=>c.kind))){
  const group=cases.filter(c=>c.kind===kind);
  console.log(kind,group.filter(c=>c.rank===1).length,group.length,group.filter(c=>!c.pass).slice(0,3).map(c=>[c.query,c.rank,c.actual?.name]));
}
const report=["# FileSure search accuracy audit","",JSON.stringify(summary),"",
"Ranks are 1-based by CIN. — = absent. Each positive must meet its rank limit and match the same position in the six autocomplete suggestions. Negative cases require no matches in either mode. Top-k excludes negatives. Cases are synthetic query variants of supplied rows, not user traffic.","",
"|Type|Query|Expected|Actual first|Rank|Preview rank|Limit|Result|","|---|---|---|---|---:|---:|---:|---|",
...cases.map(c=>[c.kind,JSON.stringify(c.query),label(c.expected),label(c.actual),c.rank||"—",c.suggestion||"—",c.limit,c.pass?"Pass":"Fail"].join("|"))];
writeFileSync("SEARCH_AUDIT.md",report.join("\n")+"\n");
if(failed.length) process.exitCode=1;
