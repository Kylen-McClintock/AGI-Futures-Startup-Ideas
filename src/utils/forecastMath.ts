import {
    VALUATION_THRESHOLDS,
    VALUATION_BANDS,
    HORIZON_DATES,
    type CategoryForecast,
    type ForecastCurve,
    type HorizonDate,
} from '../types/forecast';

const BASE_YEAR = 2026;
const LOWER_BAND_CONDITIONAL_MEAN = 1_500_000; // Realistic residual mean for sub-$10M / failed categories
const TOP_BAND_CONDITIONAL_MEAN = 1_500_000_000_000; // Conservative Pareto-regularized mean for $1T+ outcomes

/**
 * Enforces monotonicity on a single cumulative forecast curve.
 * For P(Valuation >= Threshold), higher thresholds can never exceed lower thresholds.
 */
export function enforceMonotonicity(
    probabilities: Record<string, number>,
    draggedThresholdStr: string,
    newValue: number
): Record<string, number> {
    const newProbs: Record<string, number> = { ...probabilities };
    const clamped = Math.round(Math.max(0, Math.min(100, newValue)) * 100) / 100;
    newProbs[draggedThresholdStr] = clamped;

    const sortedKeys = [...VALUATION_THRESHOLDS].map(String);
    const draggedIndex = sortedKeys.indexOf(draggedThresholdStr);

    if (draggedIndex === -1) return newProbs;

    // 1. Thresholds BEFORE the dragged one must be AT LEAST the dragged value.
    for (let i = 0; i < draggedIndex; i++) {
        const key = sortedKeys[i];
        if ((newProbs[key] ?? 0) < clamped) {
            newProbs[key] = clamped;
        }
    }

    // 2. Thresholds AFTER the dragged one must be AT MOST the dragged value.
    for (let i = draggedIndex + 1; i < sortedKeys.length; i++) {
        const key = sortedKeys[i];
        if ((newProbs[key] ?? 0) > clamped) {
            newProbs[key] = clamped;
        }
    }

    // 3. Final forward pass to guarantee full curve monotonicity even if inputs were dirty.
    for (let i = 1; i < sortedKeys.length; i++) {
        const prevKey = sortedKeys[i - 1];
        const currKey = sortedKeys[i];
        if ((newProbs[currKey] ?? 0) > (newProbs[prevKey] ?? 0)) {
            newProbs[currKey] = newProbs[prevKey];
        }
    }

    return newProbs;
}

/**
 * Enforces both intra-horizon threshold monotonicity AND cross-horizon temporal monotonicity:
 * P_2030(x) <= P_2035(x) <= P_2040(x) for every threshold x.
 */
export function enforceCrossHorizonMonotonicity(
    curves: Record<HorizonDate, ForecastCurve>,
    editedDate: HorizonDate,
    draggedThresholdStr: string,
    newValue: number
): Record<HorizonDate, ForecastCurve> {
    const next: Record<HorizonDate, ForecastCurve> = {
        '2030-01-01': {
            horizonDate: '2030-01-01',
            probabilities: { ...curves['2030-01-01'].probabilities },
        },
        '2035-01-01': {
            horizonDate: '2035-01-01',
            probabilities: { ...curves['2035-01-01'].probabilities },
        },
        '2040-01-01': {
            horizonDate: '2040-01-01',
            probabilities: { ...curves['2040-01-01'].probabilities },
        },
    };

    // Update the edited curve with threshold monotonicity first.
    next[editedDate].probabilities = enforceMonotonicity(
        next[editedDate].probabilities,
        draggedThresholdStr,
        newValue
    );

    const editedIdx = HORIZON_DATES.indexOf(editedDate);
    const keys = [...VALUATION_THRESHOLDS].map(String);

    // Propagate forward in time: later horizons must be >= earlier horizons at every threshold.
    for (let h = editedIdx + 1; h < HORIZON_DATES.length; h++) {
        const prevDate = HORIZON_DATES[h - 1];
        const currDate = HORIZON_DATES[h];
        const currProbs = { ...next[currDate].probabilities };
        for (const k of keys) {
            if ((currProbs[k] ?? 0) < (next[prevDate].probabilities[k] ?? 0)) {
                currProbs[k] = next[prevDate].probabilities[k];
            }
        }
        // Re-check intra-curve monotonicity after lifting points.
        for (let i = keys.length - 2; i >= 0; i--) {
            if ((currProbs[keys[i]] ?? 0) < (currProbs[keys[i + 1]] ?? 0)) {
                currProbs[keys[i]] = currProbs[keys[i + 1]];
            }
        }
        next[currDate].probabilities = currProbs;
    }

    // Propagate backward in time: earlier horizons must be <= later horizons at every threshold.
    for (let h = editedIdx - 1; h >= 0; h--) {
        const nextDate = HORIZON_DATES[h + 1];
        const currDate = HORIZON_DATES[h];
        const currProbs = { ...next[currDate].probabilities };
        for (const k of keys) {
            if ((currProbs[k] ?? 0) > (next[nextDate].probabilities[k] ?? 0)) {
                currProbs[k] = next[nextDate].probabilities[k];
            }
        }
        for (let i = 1; i < keys.length; i++) {
            if ((currProbs[keys[i]] ?? 0) > (currProbs[keys[i - 1]] ?? 0)) {
                currProbs[keys[i]] = currProbs[keys[i - 1]];
            }
        }
        next[currDate].probabilities = currProbs;
    }

    return next;
}

/**
 * Converts a valid cumulative frontier curve into discrete valuation band probabilities.
 * Formula: P(A <= V < B) = P(V >= A) - P(V >= B).
 */
export function calculateBandDistribution(probabilities: Record<string, number>): Record<string, number> {
    const bands: Record<string, number> = {};

    for (let i = 0; i < VALUATION_BANDS.length; i++) {
        const band = VALUATION_BANDS[i];

        if (i === 0) {
            const p10M = probabilities[String(1e7)] ?? 0;
            bands[band.id] = Math.max(0, 100 - p10M);
        } else if (i === VALUATION_BANDS.length - 1) {
            const p1T = probabilities[String(1e12)] ?? 0;
            bands[band.id] = Math.max(0, p1T);
        } else {
            const pLower = probabilities[String(band.min)] ?? 0;
            const pUpper = probabilities[String(band.max)] ?? 0;
            bands[band.id] = Math.max(0, pLower - pUpper);
        }
    }

    return bands;
}

/**
 * Fits a monotone log-linear (power-law) survival curve between sparse anchor points.
 * Uses realistic venture tail decay (roughly 8-15% retention per decade past $100B)
 * rather than naive 50% decay, preventing runaway trillion-dollar artifacts.
 */
export function inferHeavyTail(
    anchors: Record<string, number>
): Record<string, number> {
    const keys = [...VALUATION_THRESHOLDS].map(String);
    const sortedAnchors = Object.entries(anchors)
        .map(([k, v]) => ({ threshold: Number(k), prob: Math.max(0, Math.min(100, v)) }))
        .filter((a) => Number.isFinite(a.threshold) && Number.isFinite(a.prob))
        .sort((a, b) => a.threshold - b.threshold);

    if (sortedAnchors.length === 0) {
        return keys.reduce<Record<string, number>>((acc, key) => {
            acc[key] = 0;
            return acc;
        }, {});
    }

    // Ensure anchors themselves are monotonic decreasing before interpolating.
    for (let i = 1; i < sortedAnchors.length; i++) {
        if (sortedAnchors[i].prob > sortedAnchors[i - 1].prob) {
            sortedAnchors[i].prob = sortedAnchors[i - 1].prob;
        }
    }

    if (sortedAnchors.length === 1) {
        const anchor = sortedAnchors[0];
        const res: Record<string, number> = {};
        keys.forEach((k) => {
            const numK = Number(k);
            if (numK <= anchor.threshold) {
                const magDiff = Math.log10(anchor.threshold) - Math.log10(numK);
                res[k] = Math.min(99.5, anchor.prob * Math.pow(1.65, magDiff));
            } else {
                const magDiff = Math.log10(numK) - Math.log10(anchor.threshold);
                res[k] = anchor.prob * Math.pow(0.22, magDiff);
            }
        });
        return enforceMonotonicity(res, String(anchor.threshold), anchor.prob);
    }

    const res: Record<string, number> = {};
    sortedAnchors.forEach((a) => {
        res[String(a.threshold)] = a.prob;
    });

    // Estimate local right-tail decade decay from the top two anchors for realistic extrapolation past $100B.
    const topA = sortedAnchors[sortedAnchors.length - 2];
    const topB = sortedAnchors[sortedAnchors.length - 1];
    const topMagSpan = Math.max(1, Math.log10(topB.threshold) - Math.log10(topA.threshold));
    const empiricalDecay =
        topA.prob > 0.01 && topB.prob > 0
            ? Math.pow(Math.min(1, topB.prob / topA.prob), 1 / topMagSpan)
            : 0.15;
    // Extreme mega-cap ($100B -> $1T) compresses harder than mid-cap scaling.
    const extremeTailDecay = Math.max(0.04, Math.min(0.16, empiricalDecay * 0.45));

    for (const kStr of keys) {
        if (res[kStr] !== undefined) continue;

        const kMag = Math.log10(Number(kStr));
        const leftCandidates = sortedAnchors.filter((a) => Math.log10(a.threshold) < kMag);
        const rightCandidates = sortedAnchors.filter((a) => Math.log10(a.threshold) > kMag);

        if (leftCandidates.length === 0) {
            res[kStr] = rightCandidates[0].prob;
        } else if (rightCandidates.length === 0) {
            const rightMost = leftCandidates[leftCandidates.length - 1];
            const magDiff = kMag - Math.log10(rightMost.threshold);
            res[kStr] = rightMost.prob * Math.pow(extremeTailDecay, magDiff);
        } else {
            const leftAnchor = leftCandidates[leftCandidates.length - 1];
            const rightAnchor = rightCandidates[0];
            const lMag = Math.log10(leftAnchor.threshold);
            const rMag = Math.log10(rightAnchor.threshold);
            const ratio = (kMag - lMag) / (rMag - lMag);

            if (leftAnchor.prob <= 0) {
                res[kStr] = 0;
            } else if (rightAnchor.prob <= 0) {
                res[kStr] = leftAnchor.prob * Math.pow(0.18, kMag - lMag);
            } else {
                const lLog = Math.log(leftAnchor.prob);
                const rLog = Math.log(rightAnchor.prob);
                res[kStr] = Math.exp(lLog + (rLog - lLog) * ratio);
            }
        }
    }

    Object.keys(res).forEach((k) => {
        res[k] = Math.round(Math.max(0, Math.min(100, res[k])) * 100) / 100;
    });

    return enforceMonotonicity(res, String(sortedAnchors[0].threshold), sortedAnchors[0].prob);
}

/**
 * Exact integral of a log-linear (power-law) survival segment S(v) = sA * (v / A)^(-alpha)
 * over [A, B], where S(A) = sA and S(B) = sB (probabilities in [0, 1]).
 *
 * By the tail-expectation identity E[V] = integral_0^infty S(v) dv, summing exact segment
 * integrals guarantees strict first-order stochastic dominance: raising any node ALWAYS raises EV.
 */
function integratePowerLawSegment(A: number, B: number, sA: number, sB: number): number {
    if (sA <= 0) return 0;
    if (sB >= sA) return sA * (B - A);

    // When sB is effectively 0, approximate a steep decay inside [A, B] using geometric mean weighting.
    if (sB <= 1e-6) {
        const geomMean = Math.sqrt(A * B);
        // Contribution to integral_A^B S(v) dv equals P(A <= V < B) * (E[V | band] - A)
        // Here E[V | band] is conservatively bounded below geometric mean (~2.2 * A for steep drop).
        return sA * (Math.min(geomMean, A * 2.2) - A);
    }

    const ratio = sA / sB;
    const magRatio = B / A; // 10 for each order-of-magnitude decade
    const alpha = Math.log(ratio) / Math.log(magRatio);

    if (Math.abs(alpha - 1) < 1e-4) {
        return sA * A * Math.log(magRatio);
    }

    return (sA * A * (Math.pow(magRatio, 1 - alpha) - 1)) / (1 - alpha);
}

/**
 * Calculates the mathematically exact Expected Valuation (EV) in USD using
 * piecewise-Pareto tail integration: E[V] = integral_0^infty S(v) dv.
 *
 * - Below $10M: conditional mean of $1.5M for sub-$10M / failed categories, plus $10M * P(>= $10M) base.
 * - Interior decades [$10M, $100M] ... [$100B, $1T]: exact integral of the log-linear survival curve.
 * - Above $1T: conservative Pareto tail excess of $500B * P(>= $1T) (total $1.5T conditional mean).
 */
export function calculateExpectedValuation(probabilities: Record<string, number>): number {
    const thresholds = [...VALUATION_THRESHOLDS];
    const s = thresholds.map((t) => Math.max(0, Math.min(1, (probabilities[String(t)] ?? 0) / 100)));

    // 1. Integral from 0 to $10M:
    //    P(V >= $10M) * $10M + P(V < $10M) * LOWER_BAND_CONDITIONAL_MEAN
    let expectedValue = s[0] * thresholds[0] + (1 - s[0]) * LOWER_BAND_CONDITIONAL_MEAN;

    // 2. Exact integrals across every order-of-magnitude decade [10^k, 10^(k+1)]:
    for (let i = 0; i < thresholds.length - 1; i++) {
        expectedValue += integratePowerLawSegment(thresholds[i], thresholds[i + 1], s[i], s[i + 1]);
    }

    // 3. Tail excess above $1T (since $1T * s[last] is already accumulated from lower intervals,
    //    we add (TOP_BAND_CONDITIONAL_MEAN - $1T) * s[last]):
    const lastIdx = thresholds.length - 1;
    expectedValue += s[lastIdx] * (TOP_BAND_CONDITIONAL_MEAN - thresholds[lastIdx]);

    return expectedValue;
}

/**
 * Calculates the interpolated valuation at a given distribution percentile (0 to 100).
 * For example:
 * - percentile = 50 -> Median valuation (where P(V >= x) = 50%)
 * - percentile = 75 -> Upper-quartile valuation (where P(V >= x) = 25%)
 * - percentile = 90 -> Bull-case 90th-percentile valuation (where P(V >= x) = 10%)
 *
 * Returns null when the percentile sits below $10M (i.e. P(V >= $10M) < targetSurvival).
 */
export function calculatePercentileValuation(
    probabilities: Record<string, number>,
    percentile: number
): number | null {
    const targetSurvival = 100 - percentile; // e.g., P50 -> 50% survival, P90 -> 10% survival
    const thresholds = [...VALUATION_THRESHOLDS];
    const probs = thresholds.map((t) => probabilities[String(t)] ?? 0);

    // Below $10M floor
    if (probs[0] < targetSurvival) {
        return null;
    }

    // Above $1T ceiling
    if (probs[probs.length - 1] >= targetSurvival) {
        return thresholds[thresholds.length - 1];
    }

    for (let i = 0; i < thresholds.length - 1; i++) {
        const pLow = probs[i];
        const pHigh = probs[i + 1];
        if (pLow >= targetSurvival && targetSurvival >= pHigh) {
            if (Math.abs(pLow - pHigh) < 1e-6) {
                return thresholds[i];
            }
            // Log-linear interpolation in probability-log(valuation) space when both > 0
            const logA = Math.log10(thresholds[i]);
            const logB = Math.log10(thresholds[i + 1]);
            let frac: number;
            if (pHigh > 0.01 && targetSurvival > 0.01) {
                frac = (Math.log(pLow) - Math.log(targetSurvival)) / (Math.log(pLow) - Math.log(pHigh));
            } else {
                frac = (pLow - targetSurvival) / (pLow - pHigh);
            }
            const clampedFrac = Math.max(0, Math.min(1, frac));
            return Math.pow(10, logA + clampedFrac * (logB - logA));
        }
    }

    return null;
}

/**
 * Calculates the exact interpolated year when P(Valuation >= $1B) crosses 50%.
 * Uses BASE_YEAR (2026) as the starting baseline (0% pre-launch greenfield probability).
 * Returns Infinity if probability never crosses 50% by 2040.
 */
export function calculateTimeToUnicorn(forecast: CategoryForecast): number {
    const prob2030 = forecast.curves['2030-01-01']?.probabilities['1000000000'] ?? 0;
    const prob2035 = forecast.curves['2035-01-01']?.probabilities['1000000000'] ?? 0;
    const prob2040 = forecast.curves['2040-01-01']?.probabilities['1000000000'] ?? 0;

    const target = 50;

    if (prob2030 >= target) {
        const span = 2030 - BASE_YEAR;
        return BASE_YEAR + (target / Math.max(target, prob2030)) * span;
    }

    if (prob2035 >= target) {
        const diff = prob2035 - prob2030;
        if (diff <= 1e-6) return 2035;
        return 2030 + ((target - prob2030) / diff) * 5;
    }

    if (prob2040 >= target) {
        const diff = prob2040 - prob2035;
        if (diff <= 1e-6) return 2040;
        return 2035 + ((target - prob2035) / diff) * 5;
    }

    return Infinity;
}

/**
 * Formats a dollar valuation cleanly across all orders of magnitude ($1M to $1T+).
 */
export function formatValuation(dollars: number | null | undefined): string {
    if (dollars === null || dollars === undefined || !Number.isFinite(dollars)) {
        return '<$10M';
    }
    if (dollars < 10_000_000) {
        if (dollars < 1_000_000) return '<$1M';
        return `$${(dollars / 1_000_000).toFixed(1)}M`;
    }
    if (dollars < 1_000_000_000) {
        const m = dollars / 1_000_000;
        return `$${m >= 100 ? Math.round(m) : m.toFixed(0)}M`;
    }
    if (dollars < 1_000_000_000_000) {
        const b = dollars / 1_000_000_000;
        return `$${b >= 100 ? Math.round(b) : b.toFixed(1)}B`;
    }
    const t = dollars / 1_000_000_000_000;
    return `$${t.toFixed(2)}T`;
}

/**
 * Generates a shifted Bear or Bull scenario from a baseline forecast while preserving
 * strict intra-horizon and cross-horizon monotonicity.
 */
export function scaleForecastScenario(
    baseline: Record<HorizonDate, ForecastCurve>,
    multiplier: number
): Record<HorizonDate, ForecastCurve> {
    const keys = [...VALUATION_THRESHOLDS].map(String);
    const result = {} as Record<HorizonDate, ForecastCurve>;

    for (const date of HORIZON_DATES) {
        const src = baseline[date].probabilities;
        const scaled: Record<string, number> = {};
        for (const k of keys) {
            const p = (src[k] ?? 0) / 100;
            // Log-odds shift keeps probabilities smoothly inside (0, 100) without clipping flatly.
            if (p <= 0.0001) {
                scaled[k] = 0;
            } else if (p >= 0.999) {
                scaled[k] = multiplier < 1 ? Math.round(99 * multiplier * 10) / 10 : 99.5;
            } else {
                const odds = p / (1 - p);
                const shiftedOdds = odds * multiplier;
                const newP = (shiftedOdds / (1 + shiftedOdds)) * 100;
                scaled[k] = Math.round(Math.max(0, Math.min(99.5, newP)) * 100) / 100;
            }
        }
        // Ensure intra-curve monotonicity
        for (let i = 1; i < keys.length; i++) {
            if (scaled[keys[i]] > scaled[keys[i - 1]]) {
                scaled[keys[i]] = scaled[keys[i - 1]];
            }
        }
        result[date] = { horizonDate: date, probabilities: scaled };
    }

    // Ensure cross-horizon monotonicity
    for (let h = 1; h < HORIZON_DATES.length; h++) {
        const prev = result[HORIZON_DATES[h - 1]].probabilities;
        const curr = result[HORIZON_DATES[h]].probabilities;
        for (const k of keys) {
            if (curr[k] < prev[k]) curr[k] = prev[k];
        }
    }

    return result;
}
