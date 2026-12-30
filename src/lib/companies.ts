import records from "./companies.json";

export interface Company {
  company_number: string;
  name: string;
  old_name: string;
  state: string;
  incorporated: string;
  status: string;
  paid_up_capital_inr: number;
}

export const companies: readonly Company[] = records;
export function getCompany(cin: string) {
  return companies.find(company => company.company_number === cin.trim().toUpperCase());
}
