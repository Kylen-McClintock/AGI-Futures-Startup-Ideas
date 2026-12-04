export type ValuationThreshold =
  | 10_000_000
  | 100_000_000
  | 1_000_000_000
  | 10_000_000_000
  | 100_000_000_000
  | 1_000_000_000_000;

export const VALUATION_THRESHOLDS = [
  10_000_000,
  100_000_000,
  1_000_000_000,
  10_000_000_000,
  100_000_000_000,
  1_000_000_000_000
] as const;

export type HorizonDate = '2030-01-01' | '2035-01-01' | '2040-01-01';

export const HORIZON_DATES: readonly HorizonDate[] = [
  '2030-01-01',
  '2035-01-01',
  '2040-01-01'
] as const;

export type ForecastSourceType = 'AI' | 'Editorial' | 'Member' | 'FrontierMember' | 'Aggregate';

export type AgiSensitivityRating =
  | 'Tailwind'
  | 'Physical & Trust Shield'
  | 'Mixed'
  | 'Lab-Absorption Risk';

/**
 * A single cumulative monotonic curve for one specific date horizon.
 * Keys are the stringified threshold values, values are probabilities from [0, 100].
 */
export type ForecastCurve = {
  horizonDate: HorizonDate;
  probabilities: Record<string, number>;
};

/**
 * A complete forecast submission containing curves for all 3 horizons.
 */
export type CategoryForecast = {
  id: string;
  targetIdeaSlug: string;
  sourceType: ForecastSourceType;
  sourceUserId?: string;
  updatedAt: string;
  curves: Record<HorizonDate, ForecastCurve>;
};

export type ComparableAnchor = {
  name: string;
  valuation: string;
  relevance: string;
};

export type HorizonMilestone = {
  regime: string;
  revenueTarget: string;
  catalyst: string;
};

export type ForecastAnalysis = {
  archetype: string;
  tamAnchor: string;
  revenueModel: string;
  valuationMultiple: string;
  agiSensitivity: AgiSensitivityRating;
  agiSensitivityNote: string;
  keyCatalysts: string[];
  ceilingConstraints: string[];
  comparables: ComparableAnchor[];
  horizonMilestones: Record<HorizonDate, HorizonMilestone>;
};

export type ForecastData = {
  forecast: CategoryForecast;
  aiRationale: string;
  analysis: ForecastAnalysis;
};

// --- Display Utility Constants ---
export const THRESHOLD_LABELS: Record<string, string> = {
  "10000000": "$10M",
  "100000000": "$100M",
  "1000000000": "$1B",
  "10000000000": "$10B",
  "100000000000": "$100B",
  "1000000000000": "$1T"
};

export const VALUATION_BANDS = [
  { id: "band_1", label: "<$10M",         fullLabel: "Below $10M",    min: 0,                   max: 10_000_000 },
  { id: "band_2", label: "$10M-$100M",    fullLabel: "$10M to $100M", min: 10_000_000,          max: 100_000_000 },
  { id: "band_3", label: "$100M-$1B",     fullLabel: "$100M to $1B",  min: 100_000_000,         max: 1_000_000_000 },
  { id: "band_4", label: "$1B-$10B",      fullLabel: "$1B to $10B",   min: 1_000_000_000,       max: 10_000_000_000 },
  { id: "band_5", label: "$10B-$100B",    fullLabel: "$10B to $100B", min: 10_000_000_000,      max: 100_000_000_000 },
  { id: "band_6", label: "$100B-$1T",     fullLabel: "$100B to $1T",  min: 100_000_000_000,     max: 1_000_000_000_000 },
  { id: "band_7", label: "$1T+",          fullLabel: "$1T+",          min: 1_000_000_000_000,   max: Infinity }
] as const;
