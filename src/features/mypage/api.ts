import { request } from "../../shared/api";
import type { Country } from "../../shared/api";

export function getCountries(): Promise<Country[]> {
  return request("/countries", { auth: false });
}
