// Per-state roofing and tree service general liability prices (low and median) and per-line quote counts (Kevin 12/23
// competitor-gap build). Source: Cohesive Insurance CRM, read 2026-12-23 (read-only). Generated; edit only by re-running
// the pull, never by hand.
// STATE_PRICES: GL quotes created Oct 20 to Nov 26, 2026 whose parsed quote letter shows $1M per occurrence / $2M
// aggregate and a primary (largest share) class of roofing or tree work; state from the insured address on the letter
// (quotes with no readable state are left out). Cheapest quote per business and policy form; n = businesses.
// LINE_QUOTES: non-GL quotes for businesses named as roofing or tree companies, through Dec 23, 2026 (first and last
// quote date per line below), cheapest per
// business. Roofing workers' comp leaves out two quotes rated only on clerical (8810) or supervisor (5606) payroll.
// A coverage figure is published only when 5 or more businesses were quoted.

export const STATE_PRICES_READ = "2026-12-23";
export const STATE_PRICES_WINDOW = { start: "2026-10-20", end: "2026-11-26" };
export type FormStat = { n: number; low: number; median: number } | null;
export type StatePriceRow = { abbr: string; businesses: number; occ: FormStat; cm: FormStat };
export type LineStat = { businesses: number; low: number | null; median: number | null; first: string | null; last: string | null };

export const STATE_PRICES: Record<"roof" | "tree", StatePriceRow[]> = {
 "roof": [
  {
   "abbr": "TX",
   "businesses": 69,
   "occ": {
    "n": 68,
    "low": 1795.09,
    "median": 1895.09
   },
   "cm": {
    "n": 67,
    "low": 1359.42,
    "median": 1446.99
   }
  },
  {
   "abbr": "FL",
   "businesses": 42,
   "occ": {
    "n": 39,
    "low": 1795.09,
    "median": 1895.09
   },
   "cm": {
    "n": 40,
    "low": 1359.42,
    "median": 1459.42
   }
  },
  {
   "abbr": "GA",
   "businesses": 19,
   "occ": {
    "n": 19,
    "low": 1795.09,
    "median": 1795.09
   },
   "cm": {
    "n": 19,
    "low": 1359.42,
    "median": 1359.42
   }
  },
  {
   "abbr": "CO",
   "businesses": 15,
   "occ": {
    "n": 15,
    "low": 1795.09,
    "median": 1795.09
   },
   "cm": {
    "n": 14,
    "low": 1359.42,
    "median": 1359.42
   }
  },
  {
   "abbr": "OH",
   "businesses": 13,
   "occ": {
    "n": 13,
    "low": 1795.09,
    "median": 1895.09
   },
   "cm": {
    "n": 12,
    "low": 1359.42,
    "median": 1568.88
   }
  },
  {
   "abbr": "IL",
   "businesses": 12,
   "occ": {
    "n": 12,
    "low": 1795.09,
    "median": 1895.09
   },
   "cm": {
    "n": 12,
    "low": 1359.42,
    "median": 1459.42
   }
  },
  {
   "abbr": "MO",
   "businesses": 11,
   "occ": {
    "n": 11,
    "low": 1795.09,
    "median": 1795.09
   },
   "cm": {
    "n": 9,
    "low": 1359.42,
    "median": 1359.42
   }
  },
  {
   "abbr": "MA",
   "businesses": 9,
   "occ": {
    "n": 9,
    "low": 1795.09,
    "median": 1895.09
   },
   "cm": {
    "n": 9,
    "low": 1359.42,
    "median": 1446.99
   }
  },
  {
   "abbr": "TN",
   "businesses": 9,
   "occ": {
    "n": 8,
    "low": 1795.09,
    "median": 1895.09
   },
   "cm": {
    "n": 9,
    "low": 1359.42,
    "median": 1446.99
   }
  },
  {
   "abbr": "NC",
   "businesses": 8,
   "occ": {
    "n": 8,
    "low": 1795.09,
    "median": 1895.09
   },
   "cm": {
    "n": 8,
    "low": 1359.42,
    "median": 1446.99
   }
  },
  {
   "abbr": "NJ",
   "businesses": 8,
   "occ": {
    "n": 8,
    "low": 1795.09,
    "median": 1795.09
   },
   "cm": {
    "n": 8,
    "low": 1359.42,
    "median": 1359.42
   }
  },
  {
   "abbr": "WI",
   "businesses": 8,
   "occ": {
    "n": 8,
    "low": 1795.09,
    "median": 1895.09
   },
   "cm": {
    "n": 8,
    "low": 1359.42,
    "median": 1459.42
   }
  },
  {
   "abbr": "VA",
   "businesses": 7,
   "occ": {
    "n": 7,
    "low": 1795.09,
    "median": 1895.09
   },
   "cm": {
    "n": 7,
    "low": 1359.42,
    "median": 1446.99
   }
  },
  {
   "abbr": "AZ",
   "businesses": 6,
   "occ": {
    "n": 6,
    "low": 1795.09,
    "median": 1845.09
   },
   "cm": {
    "n": 6,
    "low": 1359.42,
    "median": 1403.2
   }
  },
  {
   "abbr": "IN",
   "businesses": 6,
   "occ": {
    "n": 6,
    "low": 1795.09,
    "median": 1906.3
   },
   "cm": {
    "n": 5,
    "low": 1359.42,
    "median": 1446.99
   }
  },
  {
   "abbr": "NY",
   "businesses": 6,
   "occ": {
    "n": 6,
    "low": 1795.09,
    "median": 1845.09
   },
   "cm": {
    "n": 6,
    "low": 1359.42,
    "median": 1409.42
   }
  },
  {
   "abbr": "PA",
   "businesses": 6,
   "occ": {
    "n": 6,
    "low": 1795.09,
    "median": 1895.09
   },
   "cm": {
    "n": 6,
    "low": 1359.42,
    "median": 1459.42
   }
  },
  {
   "abbr": "SC",
   "businesses": 6,
   "occ": {
    "n": 6,
    "low": 1795.09,
    "median": 1795.09
   },
   "cm": {
    "n": 5,
    "low": 1359.42,
    "median": 1359.42
   }
  },
  {
   "abbr": "AL",
   "businesses": 5,
   "occ": {
    "n": 5,
    "low": 1795.09,
    "median": 1895.09
   },
   "cm": {
    "n": 5,
    "low": 1359.42,
    "median": 1459.42
   }
  },
  {
   "abbr": "MD",
   "businesses": 5,
   "occ": {
    "n": 3,
    "low": 1795.09,
    "median": 1795.09
   },
   "cm": {
    "n": 5,
    "low": 1359.42,
    "median": 1359.42
   }
  },
  {
   "abbr": "MI",
   "businesses": 5,
   "occ": {
    "n": 5,
    "low": 1795.09,
    "median": 1895.09
   },
   "cm": {
    "n": 4,
    "low": 1359.42,
    "median": 1453.2
   }
  },
  {
   "abbr": "MN",
   "businesses": 5,
   "occ": {
    "n": 5,
    "low": 1795.09,
    "median": 1895.09
   },
   "cm": {
    "n": 5,
    "low": 1359.42,
    "median": 1446.99
   }
  },
  {
   "abbr": "UT",
   "businesses": 5,
   "occ": {
    "n": 5,
    "low": 1795.09,
    "median": 1917.52
   },
   "cm": {
    "n": 5,
    "low": 1359.42,
    "median": 1446.99
   }
  },
  {
   "abbr": "MT",
   "businesses": 4,
   "occ": {
    "n": 4,
    "low": 1795.09,
    "median": 1895.09
   },
   "cm": {
    "n": 4,
    "low": 1359.42,
    "median": 1453.2
   }
  },
  {
   "abbr": "KY",
   "businesses": 3,
   "occ": {
    "n": 3,
    "low": 1795.09,
    "median": 1795.09
   },
   "cm": {
    "n": 2,
    "low": 1359.42,
    "median": 1359.42
   }
  },
  {
   "abbr": "HI",
   "businesses": 2,
   "occ": {
    "n": 1,
    "low": 1895.09,
    "median": 1895.09
   },
   "cm": {
    "n": 2,
    "low": 2423.43,
    "median": 2431.27
   }
  },
  {
   "abbr": "ID",
   "businesses": 2,
   "occ": {
    "n": 2,
    "low": 1795.09,
    "median": 1998.12
   },
   "cm": {
    "n": 2,
    "low": 1359.42,
    "median": 1518.88
   }
  },
  {
   "abbr": "LA",
   "businesses": 2,
   "occ": null,
   "cm": {
    "n": 2,
    "low": 5741.34,
    "median": 7357.84
   }
  },
  {
   "abbr": "OK",
   "businesses": 2,
   "occ": null,
   "cm": {
    "n": 2,
    "low": 2531.59,
    "median": 2531.59
   }
  },
  {
   "abbr": "OR",
   "businesses": 2,
   "occ": {
    "n": 2,
    "low": 1917.52,
    "median": 15250.38
   },
   "cm": {
    "n": 2,
    "low": 1446.99,
    "median": 9439.65
   }
  },
  {
   "abbr": "AR",
   "businesses": 1,
   "occ": {
    "n": 1,
    "low": 1795.09,
    "median": 1795.09
   },
   "cm": {
    "n": 1,
    "low": 1359.42,
    "median": 1359.42
   }
  },
  {
   "abbr": "CA",
   "businesses": 1,
   "occ": {
    "n": 1,
    "low": 1917.52,
    "median": 1917.52
   },
   "cm": {
    "n": 1,
    "low": 1446.99,
    "median": 1446.99
   }
  },
  {
   "abbr": "CT",
   "businesses": 1,
   "occ": {
    "n": 1,
    "low": 1895.09,
    "median": 1895.09
   },
   "cm": {
    "n": 1,
    "low": 1459.42,
    "median": 1459.42
   }
  },
  {
   "abbr": "DE",
   "businesses": 1,
   "occ": {
    "n": 1,
    "low": 10622.96,
    "median": 10622.96
   },
   "cm": {
    "n": 1,
    "low": 6731.43,
    "median": 6731.43
   }
  },
  {
   "abbr": "NM",
   "businesses": 1,
   "occ": {
    "n": 1,
    "low": 1895.09,
    "median": 1895.09
   },
   "cm": {
    "n": 1,
    "low": 1459.42,
    "median": 1459.42
   }
  },
  {
   "abbr": "RI",
   "businesses": 1,
   "occ": null,
   "cm": {
    "n": 1,
    "low": 2456.54,
    "median": 2456.54
   }
  },
  {
   "abbr": "WY",
   "businesses": 1,
   "occ": null,
   "cm": {
    "n": 1,
    "low": 9514.83,
    "median": 9514.83
   }
  }
 ],
 "tree": [
  {
   "abbr": "NC",
   "businesses": 22,
   "occ": {
    "n": 16,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 21,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "TX",
   "businesses": 21,
   "occ": {
    "n": 13,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 21,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "GA",
   "businesses": 19,
   "occ": {
    "n": 11,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 19,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "MO",
   "businesses": 16,
   "occ": {
    "n": 14,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 16,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "IN",
   "businesses": 15,
   "occ": {
    "n": 12,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 15,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "PA",
   "businesses": 15,
   "occ": {
    "n": 11,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 15,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "VA",
   "businesses": 12,
   "occ": {
    "n": 8,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 12,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "OH",
   "businesses": 11,
   "occ": {
    "n": 7,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 11,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "TN",
   "businesses": 11,
   "occ": {
    "n": 10,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 11,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "AL",
   "businesses": 10,
   "occ": {
    "n": 6,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 10,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "MN",
   "businesses": 10,
   "occ": {
    "n": 9,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 10,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "OR",
   "businesses": 10,
   "occ": {
    "n": 6,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 10,
    "low": 1271.18,
    "median": 1371.18
   }
  },
  {
   "abbr": "IL",
   "businesses": 9,
   "occ": {
    "n": 7,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 8,
    "low": 1271.18,
    "median": 1321.18
   }
  },
  {
   "abbr": "SC",
   "businesses": 9,
   "occ": {
    "n": 6,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 9,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "AZ",
   "businesses": 8,
   "occ": {
    "n": 7,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 8,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "KY",
   "businesses": 8,
   "occ": {
    "n": 4,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 8,
    "low": 1271.18,
    "median": 1321.18
   }
  },
  {
   "abbr": "FL",
   "businesses": 7,
   "occ": {
    "n": 4,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 7,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "CO",
   "businesses": 6,
   "occ": {
    "n": 5,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 6,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "NJ",
   "businesses": 6,
   "occ": {
    "n": 5,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 6,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "WI",
   "businesses": 6,
   "occ": {
    "n": 5,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 6,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "MS",
   "businesses": 5,
   "occ": {
    "n": 3,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 5,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "AR",
   "businesses": 4,
   "occ": {
    "n": 4,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 4,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "CT",
   "businesses": 4,
   "occ": {
    "n": 3,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 4,
    "low": 1271.18,
    "median": 1321.18
   }
  },
  {
   "abbr": "MA",
   "businesses": 4,
   "occ": {
    "n": 2,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 4,
    "low": 1271.18,
    "median": 1321.18
   }
  },
  {
   "abbr": "UT",
   "businesses": 4,
   "occ": {
    "n": 3,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 4,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "ID",
   "businesses": 3,
   "occ": {
    "n": 2,
    "low": 2012.92,
    "median": 4982.88
   },
   "cm": {
    "n": 3,
    "low": 1371.18,
    "median": 1490.11
   }
  },
  {
   "abbr": "HI",
   "businesses": 2,
   "occ": {
    "n": 1,
    "low": 1806.85,
    "median": 1806.85
   },
   "cm": {
    "n": 2,
    "low": 1371.18,
    "median": 1371.18
   }
  },
  {
   "abbr": "KS",
   "businesses": 2,
   "occ": {
    "n": 2,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 2,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "MI",
   "businesses": 2,
   "occ": {
    "n": 2,
    "low": 1706.85,
    "median": 5112.65
   },
   "cm": {
    "n": 2,
    "low": 1271.18,
    "median": 1314.97
   }
  },
  {
   "abbr": "NE",
   "businesses": 2,
   "occ": {
    "n": 1,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 2,
    "low": 1271.18,
    "median": 1321.18
   }
  },
  {
   "abbr": "NV",
   "businesses": 2,
   "occ": null,
   "cm": {
    "n": 2,
    "low": 1371.18,
    "median": 6065.59
   }
  },
  {
   "abbr": "CA",
   "businesses": 1,
   "occ": {
    "n": 1,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 1,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "DE",
   "businesses": 1,
   "occ": null,
   "cm": {
    "n": 1,
    "low": 1371.18,
    "median": 1371.18
   }
  },
  {
   "abbr": "MD",
   "businesses": 1,
   "occ": {
    "n": 1,
    "low": 1706.85,
    "median": 1706.85
   },
   "cm": {
    "n": 1,
    "low": 1271.18,
    "median": 1271.18
   }
  },
  {
   "abbr": "MT",
   "businesses": 1,
   "occ": null,
   "cm": {
    "n": 1,
    "low": 1371.18,
    "median": 1371.18
   }
  },
  {
   "abbr": "NM",
   "businesses": 1,
   "occ": null,
   "cm": {
    "n": 1,
    "low": 1371.18,
    "median": 1371.18
   }
  }
 ]
};

export const LINE_QUOTES: Record<"roof_wc" | "roof_im" | "roof_umb" | "roof_auto" | "tree_wc" | "tree_im" | "tree_umb" | "tree_auto", LineStat> = {
 "roof_wc": {
  "businesses": 8,
  "low": 309.0,
  "median": 1171.5,
  "first": "2026-12-11",
  "last": "2026-12-18"
 },
 "tree_im": {
  "businesses": 18,
  "low": 133.64,
  "median": 788.9,
  "first": "2026-11-30",
  "last": "2026-12-23"
 },
 "tree_umb": {
  "businesses": 4,
  "low": 1308.1,
  "median": 2334.4,
  "first": "2026-08-14",
  "last": "2026-12-23"
 },
 "tree_wc": {
  "businesses": 2,
  "low": 1671.0,
  "median": 5327.0,
  "first": "2026-12-21",
  "last": "2026-12-22"
 },
 "roof_im": {
  "businesses": 3,
  "low": 239.57,
  "median": 428.0,
  "first": "2026-12-19",
  "last": "2026-12-22"
 },
 "roof_umb": {
  "businesses": 4,
  "low": 2346.22,
  "median": 2948.88,
  "first": "2026-08-21",
  "last": "2026-12-23"
 },
 "roof_auto": {
  "businesses": 0,
  "low": null,
  "median": null,
  "first": null,
  "last": null
 },
 "tree_auto": {
  "businesses": 0,
  "low": null,
  "median": null,
  "first": null,
  "last": null
 }
};
