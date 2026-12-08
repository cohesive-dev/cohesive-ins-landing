// 2026 cost-data guides: cleaning, snow removal, general contractor/remodeling, restaurant (Kevin 12/08).
// Source: Cohesive Insurance CRM, read-only pull 2026-12-08. Every 2026 quote with a usable annual total, minus
// quotes we withdrew, replaced or flagged as not comparable. GL figures are $1M per occurrence / $2M aggregate.
// Each statistic is over businesses (cheapest quote per business), n = businesses. Bound = policies with status
// BOUND bound in 2026, annual premium, shown only when 3 or more. States shown only with 5 or more businesses.
// Generated from the CRM pull; edit only by re-running the pull, never by hand.

export const COST_DATA_UPDATED = "2026-12-08";

export type Stat = { n: number; low: number; p25: number; median: number; p75: number };
export type LineStat = Stat & { quotes: number; carriers: number };
export type StateStat = Stat & { abbr: string };
export type BoundStat = { n: number; businesses: number; low: number; median: number };
export type TradeCostData = {
  quotes: number; businesses: number; carriers: number; from: string; to: string;
  gl: LineStat;
  forms: { occurrence: Stat | null; claimsMade: Stat | null };
  segments: Record<string, Stat>;
  glStates: StateStat[];
  otherLines: Partial<Record<"bop" | "property" | "wc", LineStat>>;
  bopStates: StateStat[];
  bound: Partial<Record<"gl" | "bop", BoundStat>>;
};

export const CLEANING_COST_DATA: TradeCostData = {
 "quotes": 205,
 "businesses": 78,
 "carriers": 11,
 "from": "2026-08-13",
 "to": "2026-12-07",
 "gl": {
  "n": 72,
  "low": 200.0,
  "p25": 206.0,
  "median": 206.0,
  "p75": 793.09,
  "quotes": 188,
  "carriers": 8
 },
 "forms": {
  "occurrence": {
   "n": 56,
   "low": 200.0,
   "p25": 206.0,
   "median": 206.0,
   "p75": 721.0
  },
  "claimsMade": {
   "n": 48,
   "low": 693.09,
   "p25": 693.09,
   "median": 793.09,
   "p75": 793.09
  }
 },
 "segments": {
  "residential": {
   "n": 51,
   "low": 200.0,
   "p25": 206.0,
   "median": 206.0,
   "p75": 793.09
  },
  "commercial": {
   "n": 33,
   "low": 206.0,
   "p25": 515.0,
   "median": 693.09,
   "p75": 721.0
  }
 },
 "glStates": [
  {
   "abbr": "FL",
   "n": 5,
   "low": 206.0,
   "p25": 206.0,
   "median": 206.0,
   "p75": 208.0
  },
  {
   "abbr": "OR",
   "n": 5,
   "low": 206.0,
   "p25": 206.0,
   "median": 206.0,
   "p75": 206.0
  },
  {
   "abbr": "TX",
   "n": 5,
   "low": 200.0,
   "p25": 206.0,
   "median": 721.0,
   "p75": 793.09
  }
 ],
 "otherLines": {},
 "bopStates": [],
 "bound": {
  "gl": {
   "n": 10,
   "businesses": 10,
   "low": 200.0,
   "median": 350.0
  }
 }
};

export const SNOW_COST_DATA: TradeCostData = {
 "quotes": 60,
 "businesses": 40,
 "carriers": 2,
 "from": "2026-10-18",
 "to": "2026-12-07",
 "gl": {
  "n": 40,
  "low": 783.21,
  "p25": 866.04,
  "median": 934.51,
  "p75": 1063.92,
  "quotes": 60,
  "carriers": 2
 },
 "forms": {
  "occurrence": {
   "n": 17,
   "low": 1137.69,
   "p25": 1227.93,
   "median": 1227.93,
   "p75": 1227.93
  },
  "claimsMade": {
   "n": 35,
   "low": 783.21,
   "p25": 859.26,
   "median": 934.51,
   "p75": 1034.51
  }
 },
 "segments": {},
 "glStates": [
  {
   "abbr": "WI",
   "n": 6,
   "low": 813.81,
   "p25": 813.81,
   "median": 874.16,
   "p75": 1009.51
  },
  {
   "abbr": "VA",
   "n": 5,
   "low": 783.21,
   "p25": 783.21,
   "median": 1034.51,
   "p75": 1818.49
  }
 ],
 "otherLines": {},
 "bopStates": [],
 "bound": {}
};

export const GC_COST_DATA: TradeCostData = {
 "quotes": 2184,
 "businesses": 395,
 "carriers": 31,
 "from": "2026-08-13",
 "to": "2026-12-07",
 "gl": {
  "n": 382,
  "low": 466.0,
  "p25": 637.78,
  "median": 822.46,
  "p75": 1473.72,
  "quotes": 1926,
  "carriers": 19
 },
 "forms": {
  "occurrence": {
   "n": 373,
   "low": 466.0,
   "p25": 894.33,
   "median": 994.33,
   "p75": 1864.72
  },
  "claimsMade": {
   "n": 249,
   "low": 637.78,
   "p25": 637.78,
   "median": 737.78,
   "p75": 1271.18
  }
 },
 "segments": {},
 "glStates": [
  {
   "abbr": "TX",
   "n": 45,
   "low": 637.78,
   "p25": 637.78,
   "median": 985.0,
   "p75": 1459.42
  },
  {
   "abbr": "GA",
   "n": 21,
   "low": 602.0,
   "p25": 637.78,
   "median": 737.78,
   "p75": 984.88
  },
  {
   "abbr": "PA",
   "n": 20,
   "low": 575.0,
   "p25": 637.78,
   "median": 737.78,
   "p75": 2080.76
  },
  {
   "abbr": "FL",
   "n": 19,
   "low": 637.78,
   "p25": 737.78,
   "median": 1106.39,
   "p75": 1970.07
  },
  {
   "abbr": "IL",
   "n": 15,
   "low": 637.78,
   "p25": 665.43,
   "median": 793.09,
   "p75": 1182.0
  },
  {
   "abbr": "NJ",
   "n": 15,
   "low": 637.78,
   "p25": 637.78,
   "median": 1151.05,
   "p75": 1543.68
  },
  {
   "abbr": "NY",
   "n": 15,
   "low": 637.78,
   "p25": 737.78,
   "median": 1459.42,
   "p75": 3713.17
  },
  {
   "abbr": "OR",
   "n": 15,
   "low": 637.78,
   "p25": 737.78,
   "median": 737.78,
   "p75": 3597.22
  },
  {
   "abbr": "NC",
   "n": 14,
   "low": 713.36,
   "p25": 737.78,
   "median": 1545.6,
   "p75": 5211.73
  },
  {
   "abbr": "VA",
   "n": 14,
   "low": 636.0,
   "p25": 637.78,
   "median": 637.78,
   "p75": 664.86
  },
  {
   "abbr": "OH",
   "n": 13,
   "low": 637.78,
   "p25": 737.78,
   "median": 737.78,
   "p75": 737.78
  },
  {
   "abbr": "IN",
   "n": 11,
   "low": 637.78,
   "p25": 662.26,
   "median": 737.78,
   "p75": 875.39
  },
  {
   "abbr": "MA",
   "n": 10,
   "low": 637.78,
   "p25": 637.78,
   "median": 737.78,
   "p75": 874.44
  },
  {
   "abbr": "MI",
   "n": 9,
   "low": 637.78,
   "p25": 737.78,
   "median": 905.43,
   "p75": 1371.18
  },
  {
   "abbr": "MN",
   "n": 9,
   "low": 637.78,
   "p25": 637.78,
   "median": 637.78,
   "p75": 916.0
  },
  {
   "abbr": "CO",
   "n": 8,
   "low": 637.78,
   "p25": 712.78,
   "median": 1081.43,
   "p75": 1452.57
  },
  {
   "abbr": "CT",
   "n": 8,
   "low": 637.78,
   "p25": 637.78,
   "median": 761.57,
   "p75": 1009.82
  },
  {
   "abbr": "MO",
   "n": 8,
   "low": 637.78,
   "p25": 637.78,
   "median": 687.78,
   "p75": 802.95
  },
  {
   "abbr": "SC",
   "n": 8,
   "low": 637.78,
   "p25": 737.78,
   "median": 816.06,
   "p75": 1255.56
  },
  {
   "abbr": "KY",
   "n": 7,
   "low": 637.78,
   "p25": 687.78,
   "median": 737.78,
   "p75": 1037.51
  },
  {
   "abbr": "LA",
   "n": 7,
   "low": 1490.96,
   "p25": 1909.47,
   "median": 2000.0,
   "p75": 3763.05
  },
  {
   "abbr": "WI",
   "n": 6,
   "low": 637.78,
   "p25": 662.78,
   "median": 737.78,
   "p75": 1279.01
  },
  {
   "abbr": "AZ",
   "n": 5,
   "low": 637.78,
   "p25": 637.78,
   "median": 737.78,
   "p75": 904.03
  },
  {
   "abbr": "IA",
   "n": 5,
   "low": 908.33,
   "p25": 941.63,
   "median": 1027.42,
   "p75": 1027.42
  },
  {
   "abbr": "MD",
   "n": 5,
   "low": 466.0,
   "p25": 637.78,
   "median": 737.78,
   "p75": 737.78
  },
  {
   "abbr": "TN",
   "n": 5,
   "low": 637.78,
   "p25": 637.78,
   "median": 704.67,
   "p75": 785.35
  }
 ],
 "otherLines": {
  "wc": {
   "n": 11,
   "low": 950.0,
   "p25": 1293.5,
   "median": 1976.0,
   "p75": 5923.5,
   "quotes": 17,
   "carriers": 6
  }
 },
 "bopStates": [],
 "bound": {
  "gl": {
   "n": 22,
   "businesses": 22,
   "low": 500.0,
   "median": 952.0
  }
 }
};

export const RESTAURANT_COST_DATA: TradeCostData = {
 "quotes": 1675,
 "businesses": 433,
 "carriers": 24,
 "from": "2026-08-13",
 "to": "2026-12-07",
 "gl": {
  "n": 372,
  "low": 681.2,
  "p25": 2112.56,
  "median": 4043.86,
  "p75": 9527.08,
  "quotes": 838,
  "carriers": 10
 },
 "forms": {
  "occurrence": {
   "n": 364,
   "low": 681.2,
   "p25": 2216.36,
   "median": 4350.0,
   "p75": 9582.7
  },
  "claimsMade": null
 },
 "segments": {
  "noAlcohol": {
   "n": 143,
   "low": 728.0,
   "p25": 1898.99,
   "median": 3362.77,
   "p75": 6421.44
  },
  "servesAlcohol": {
   "n": 178,
   "low": 721.0,
   "p25": 3202.29,
   "median": 7188.97,
   "p75": 13774.76
  }
 },
 "glStates": [
  {
   "abbr": "TX",
   "n": 57,
   "low": 742.62,
   "p25": 1926.82,
   "median": 4013.09,
   "p75": 9921.54
  },
  {
   "abbr": "FL",
   "n": 34,
   "low": 1376.15,
   "p25": 4717.35,
   "median": 11035.49,
   "p75": 19481.4
  },
  {
   "abbr": "PA",
   "n": 26,
   "low": 1561.81,
   "p25": 2994.3,
   "median": 5249.94,
   "p75": 9082.81
  },
  {
   "abbr": "IL",
   "n": 24,
   "low": 1134.0,
   "p25": 1393.0,
   "median": 2425.5,
   "p75": 4613.5
  },
  {
   "abbr": "NY",
   "n": 20,
   "low": 2682.83,
   "p25": 9334.11,
   "median": 9527.08,
   "p75": 21400.17
  },
  {
   "abbr": "WI",
   "n": 18,
   "low": 721.0,
   "p25": 1344.92,
   "median": 2047.12,
   "p75": 7552.22
  },
  {
   "abbr": "GA",
   "n": 14,
   "low": 728.0,
   "p25": 1056.64,
   "median": 2160.6,
   "p75": 3099.19
  },
  {
   "abbr": "IN",
   "n": 13,
   "low": 2083.83,
   "p25": 3457.33,
   "median": 3847.5,
   "p75": 7644.45
  },
  {
   "abbr": "MO",
   "n": 12,
   "low": 2153.0,
   "p25": 4273.5,
   "median": 4883.55,
   "p75": 11228.44
  },
  {
   "abbr": "NJ",
   "n": 11,
   "low": 1188.6,
   "p25": 3634.3,
   "median": 4461.7,
   "p75": 5635.27
  },
  {
   "abbr": "CT",
   "n": 10,
   "low": 1971.08,
   "p25": 4125.14,
   "median": 10920.04,
   "p75": 20747.64
  },
  {
   "abbr": "MI",
   "n": 9,
   "low": 1028.43,
   "p25": 1226.65,
   "median": 2864.28,
   "p75": 5169.05
  },
  {
   "abbr": "SC",
   "n": 9,
   "low": 742.0,
   "p25": 2678.62,
   "median": 4074.64,
   "p75": 13015.74
  },
  {
   "abbr": "AL",
   "n": 8,
   "low": 1195.53,
   "p25": 1745.51,
   "median": 2402.74,
   "p75": 2983.52
  },
  {
   "abbr": "MA",
   "n": 8,
   "low": 1763.0,
   "p25": 2311.46,
   "median": 3708.4,
   "p75": 4825.7
  },
  {
   "abbr": "MN",
   "n": 8,
   "low": 927.36,
   "p25": 2182.64,
   "median": 3253.48,
   "p75": 7373.8
  },
  {
   "abbr": "OH",
   "n": 8,
   "low": 832.5,
   "p25": 882.9,
   "median": 1519.0,
   "p75": 2498.61
  },
  {
   "abbr": "CO",
   "n": 6,
   "low": 2405.01,
   "p25": 3194.56,
   "median": 5770.07,
   "p75": 8109.26
  },
  {
   "abbr": "OK",
   "n": 6,
   "low": 743.23,
   "p25": 1424.61,
   "median": 1704.64,
   "p75": 1987.86
  },
  {
   "abbr": "AR",
   "n": 5,
   "low": 1139.84,
   "p25": 1155.44,
   "median": 2658.24,
   "p75": 6476.08
  },
  {
   "abbr": "AZ",
   "n": 5,
   "low": 1955.64,
   "p25": 6140.4,
   "median": 9132.17,
   "p75": 14121.89
  }
 ],
 "otherLines": {
  "bop": {
   "n": 265,
   "low": 939.35,
   "p25": 2723.48,
   "median": 4016.42,
   "p75": 7540.63,
   "quotes": 409,
   "carriers": 9
  },
  "property": {
   "n": 101,
   "low": 656.25,
   "p25": 1451.84,
   "median": 1915.84,
   "p75": 2954.64,
   "quotes": 261,
   "carriers": 6
  },
  "wc": {
   "n": 7,
   "low": 437.0,
   "p25": 614.0,
   "median": 746.0,
   "p75": 2773.0,
   "quotes": 17,
   "carriers": 6
  }
 },
 "bopStates": [
  {
   "abbr": "TX",
   "n": 32,
   "low": 1808.3,
   "p25": 3231.73,
   "median": 6404.69,
   "p75": 12662.37
  },
  {
   "abbr": "FL",
   "n": 25,
   "low": 2571.73,
   "p25": 4622.97,
   "median": 5498.97,
   "p75": 9056.91
  },
  {
   "abbr": "NY",
   "n": 24,
   "low": 1109.96,
   "p25": 3029.9,
   "median": 6078.35,
   "p75": 9634.64
  },
  {
   "abbr": "IL",
   "n": 18,
   "low": 1109.87,
   "p25": 2269.06,
   "median": 3583.68,
   "p75": 6606.92
  },
  {
   "abbr": "PA",
   "n": 17,
   "low": 1915.63,
   "p25": 2875.77,
   "median": 4188.24,
   "p75": 5478.92
  },
  {
   "abbr": "WI",
   "n": 12,
   "low": 975.26,
   "p25": 3134.81,
   "median": 5108.8,
   "p75": 7619.62
  },
  {
   "abbr": "MO",
   "n": 11,
   "low": 1526.18,
   "p25": 2952.14,
   "median": 3588.81,
   "p75": 6868.15
  },
  {
   "abbr": "GA",
   "n": 9,
   "low": 1815.93,
   "p25": 2687.55,
   "median": 4074.95,
   "p75": 4310.29
  },
  {
   "abbr": "MA",
   "n": 9,
   "low": 1353.45,
   "p25": 2007.13,
   "median": 2459.3,
   "p75": 3051.29
  },
  {
   "abbr": "IN",
   "n": 8,
   "low": 1315.5,
   "p25": 2467.17,
   "median": 3044.14,
   "p75": 3484.18
  },
  {
   "abbr": "CT",
   "n": 7,
   "low": 2521.0,
   "p25": 3190.48,
   "median": 11427.0,
   "p75": 13212.48
  },
  {
   "abbr": "MI",
   "n": 7,
   "low": 2987.57,
   "p25": 3735.32,
   "median": 3961.96,
   "p75": 4486.81
  },
  {
   "abbr": "NJ",
   "n": 7,
   "low": 2462.42,
   "p25": 3286.68,
   "median": 4030.81,
   "p75": 5539.01
  },
  {
   "abbr": "AL",
   "n": 6,
   "low": 2614.57,
   "p25": 4250.82,
   "median": 4424.39,
   "p75": 4547.75
  },
  {
   "abbr": "MN",
   "n": 6,
   "low": 2300.29,
   "p25": 2570.35,
   "median": 3251.51,
   "p75": 13956.32
  },
  {
   "abbr": "AR",
   "n": 5,
   "low": 2097.53,
   "p25": 2468.56,
   "median": 5575.44,
   "p75": 7412.1
  },
  {
   "abbr": "OH",
   "n": 5,
   "low": 1027.71,
   "p25": 1543.0,
   "median": 2662.84,
   "p75": 3231.16
  }
 ],
 "bound": {
  "gl": {
   "n": 7,
   "businesses": 7,
   "low": 550.0,
   "median": 1856.09
  },
  "bop": {
   "n": 8,
   "businesses": 6,
   "low": 2759.0,
   "median": 6004.44
  }
 }
};

