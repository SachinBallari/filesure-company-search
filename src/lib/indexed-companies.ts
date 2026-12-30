import { companies } from "./companies";
import { createSearch } from "./search";

export const index = createSearch(companies);
