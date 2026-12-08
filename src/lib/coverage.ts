import { approvedAreas, type ServiceArea } from "@/config/business";

export type CoverageResult =
  | { status: "empty" }
  | { status: "invalid" }
  | { status: "covered"; matches: ServiceArea[]; via: "suburb" | "postcode" }
  | { status: "unconfirmed"; query: string };

const normalise = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");

/**
 * Checks a suburb name or 4-digit postcode against approved coverage.
 * A postcode match is only indicative: postcodes also contain suburbs that aren't approved.
 */
export function checkCoverage(raw: string, areas: readonly ServiceArea[] = approvedAreas): CoverageResult {
  const query = normalise(raw).replace(/,?\s*(vic|victoria)\b.*$/, "").replace(/\s+\d{4}$/, "").trim();
  if (!query) return { status: "empty" };

  if (/^\d+$/.test(query)) {
    if (query.length !== 4) return { status: "invalid" };
    const matches = areas.filter((a) => a.postcode === query);
    return matches.length ? { status: "covered", matches, via: "postcode" } : { status: "unconfirmed", query: raw.trim() };
  }

  const matches = areas.filter((a) => normalise(a.suburb) === query);
  return matches.length ? { status: "covered", matches, via: "suburb" } : { status: "unconfirmed", query: raw.trim() };
}

/** Bookings need an exact approved suburb (not just a postcode). */
export function findBookableSuburb(raw: string): ServiceArea | null {
  const r = checkCoverage(raw);
  return r.status === "covered" && r.via === "suburb" ? (r.matches[0] ?? null) : null;
}
