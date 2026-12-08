import { approvedAreas, type ServiceArea } from "@/config/business";

export type CoverageResult =
  | { status: "empty" }
  | { status: "invalid" }
  | { status: "covered"; matches: ServiceArea[] }
  | { status: "unconfirmed"; query: string };

const normalise = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");

/** Checks a suburb name or 4-digit postcode against approved coverage. */
export function checkCoverage(raw: string, areas: readonly ServiceArea[] = approvedAreas): CoverageResult {
  const query = normalise(raw).replace(/,?\s*(vic|victoria)\b.*$/, "").trim();
  if (!query) return { status: "empty" };

  if (/^\d+$/.test(query)) {
    if (query.length !== 4) return { status: "invalid" };
    const matches = areas.filter((a) => a.postcode === query);
    return matches.length ? { status: "covered", matches } : { status: "unconfirmed", query: raw.trim() };
  }

  const matches = areas.filter((a) => normalise(a.suburb) === query);
  return matches.length ? { status: "covered", matches } : { status: "unconfirmed", query: raw.trim() };
}
