import { missing } from "../lib/format";

const tones: Record<string, string> = {
  Active: "bg-green-50 text-success",
  "Strike Off": "bg-red-50 text-danger",
  "Under Liquidation": "bg-amber-50 text-warning",
  Amalgamated: "bg-surface text-gray-600",
};

export default function CompanyStatus({status}: {status: string}) {
  return <span className={"inline-block max-w-full break-words rounded-md px-2 py-1 text-xs font-medium " + (tones[status] ?? tones.Amalgamated)}>
    {status || missing}
  </span>;
}
