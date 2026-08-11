import { request } from "./client";
import type { Country } from "./types";

export function getCountries(): Promise<Country[]> {
  return request("/countries", { auth: false });
}
