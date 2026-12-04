'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
    ChevronDown,
    RotateCcw,
    TrendingUp,
    ShieldAlert,
    Sparkles,
    Building2,
    Sliders,
    Info,
} from 'lucide-react';
import {
    type CategoryForecast,
    type ForecastAnalysis,
    type ForecastCurve,
    type HorizonDate,
    type ValuationThreshold,
    HORIZON_DATES,
    VALUATION_THRESHOLDS,
    VALUATION_BANDS,
    THRESHOLD_LABELS,
} from '@/types/forecast';
import {
    enforceCrossHorizonMonotonicity,
    calculateBandDistribution,
    calculateExpectedValuation,
    calculatePercentileValuation,
    calculateTimeToUnicorn,
    formatValuation,
    inferHeavyTail,
    scaleForecastScenario,
} from '@/utils/forecastMath';

type Props = {
    initialForecast: CategoryForecast;
    aiRationale?: string;
    analysis?: ForecastAnalysis;
};

const HORIZON_META: Record<HorizonDate, { year: string; color: string; bgSoft: string; barFill: string }> = {
    '2030-01-01': {
        year: '2030',
        color: '#a855f7',
        bgSoft: 'rgba(168, 85, 247, 0.16)',
        barFill: 'bg-[#a855f7]/30',
    },
    '2035-01-01': {
        year: '2035',
        color: '#06b6d4',
        bgSoft: 'rgba(6, 182, 212, 0.16)',
        barFill: 'bg-[#06b6d4]/30',
    },
    '2040-01-01': {
        year: '2040',
        color: '#22c55e',
        bgSoft: 'rgba(34, 197, 94, 0.16)',
        barFill: 'bg-[#22c55e]/30',
    },
};

function getAgiBadgeStyles(rating?: ForecastAnalysis['agiSensitivity']): string {
    switch (rating) {
        case 'Tailwind':
            return 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300';
        case 'Physical & Trust Shield':
            return 'border-cyan-400/35 bg-cyan-500/15 text-cyan-300';
        case 'Lab-Absorption Risk':
            return 'border-amber-400/35 bg-amber-500/15 text-amber-300';
        default:
            return 'border-white/20 bg-white/10 text-white/80';
    }
}

function curvesDiffer(
    a: Record<HorizonDate, ForecastCurve>,
    b: Record<HorizonDate, ForecastCurve>
): boolean {
    for (const date of HORIZON_DATES) {
        for (const t of VALUATION_THRESHOLDS) {
            const key = String(t);
            const va = a[date]?.probabilities[key] ?? 0;
            const vb = b[date]?.probabilities[key] ?? 0;
            if (Math.abs(va - vb) > 0.05) return true;
        }
    }
    return false;
}

export default function CategoryFrontierForecast({
    initialForecast,
    aiRationale,
    analysis,
}: Props) {
    const [curves, setCurves] = useState<Record<HorizonDate, ForecastCurve>>(initialForecast.curves);
    const [activeDate, setActiveDate] = useState<HorizonDate>('2035-01-01');
    const [showDrivers, setShowDrivers] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);

    useEffect(() => {
        setCurves(initialForecast.curves);
    }, [initialForecast]);

    const activeCurve = curves[activeDate];
    const baselineCurve = initialForecast.curves[activeDate];
    const activeMeta = HORIZON_META[activeDate];
    const isCustomized = useMemo(
        () => curvesDiffer(curves, initialForecast.curves),
        [curves, initialForecast.curves]
    );

    const impliedBands = useMemo(
        () => calculateBandDistribution(activeCurve.probabilities),
        [activeCurve]
    );

    const modalBandId = useMemo(() => {
        let bestId = VALUATION_BANDS[0].id as string;
        let bestProb = -1;
        for (const band of VALUATION_BANDS) {
            const p = impliedBands[band.id] ?? 0;
            if (p > bestProb) {
                bestProb = p;
                bestId = band.id;
            }
        }
        return bestId;
    }, [impliedBands]);

    const metrics = useMemo(() => {
        const currentForecast: CategoryForecast = { ...initialForecast, curves };
        const activeEv = calculateExpectedValuation(activeCurve.probabilities);
        const baselineEv = calculateExpectedValuation(baselineCurve.probabilities);
        const medianVal = calculatePercentileValuation(activeCurve.probabilities, 50);
        const bullP90Val = calculatePercentileValuation(activeCurve.probabilities, 90);
        const unicornProb = activeCurve.probabilities['1000000000'] ?? 0;
        const decacornProb = activeCurve.probabilities['10000000000'] ?? 0;
        const timeToUnicorn = calculateTimeToUnicorn(currentForecast);

        const horizonSummaries = HORIZON_DATES.map((date) => {
            const probs = curves[date].probabilities;
            return {
                date,
                year: HORIZON_META[date].year,
                color: HORIZON_META[date].color,
                ev: calculateExpectedValuation(probs),
                p50: calculatePercentileValuation(probs, 50),
                p90: calculatePercentileValuation(probs, 90),
                p100m: probs['100000000'] ?? 0,
                p1b: probs['1000000000'] ?? 0,
                p10b: probs['10000000000'] ?? 0,
                p100b: probs['100000000000'] ?? 0,
            };
        });

        return {
            activeEv,
            baselineEv,
            evDeltaPct: baselineEv > 0 ? ((activeEv - baselineEv) / baselineEv) * 100 : 0,
            medianVal,
            bullP90Val,
            unicornProb,
            decacornProb,
            timeToUnicorn,
            horizonSummaries,
        };
    }, [initialForecast, curves, activeCurve, baselineCurve]);

    const handleProbabilityChange = (thresholdStr: string, newValue: number) => {
        setCurves((prev) =>
            enforceCrossHorizonMonotonicity(prev, activeDate, thresholdStr, newValue)
        );
    };

    const handleQuickAnchorChange = (thresholdStr: string, raw: string) => {
        const num = raw === '' ? undefined : Number(raw);
        const currentAnchors: Record<string, number> = {};
        [1e7, 1e9, 1e11].forEach((t) => {
            const p = activeCurve.probabilities[String(t)];
            if (p !== undefined) currentAnchors[String(t)] = p;
        });

        if (num !== undefined && !isNaN(num)) {
            currentAnchors[thresholdStr] = Math.max(0, Math.min(100, num));
        } else {
            delete currentAnchors[thresholdStr];
        }

        const inferred =
            Object.keys(currentAnchors).length > 0
                ? inferHeavyTail(currentAnchors)
                : Object.fromEntries(VALUATION_THRESHOLDS.map((v) => [String(v), 0]));

        // Apply inferred active-horizon curve and harmonize neighboring horizons
        setCurves((prev) => {
            let next: Record<HorizonDate, ForecastCurve> = {
                ...prev,
                [activeDate]: {
                    ...prev[activeDate],
                    probabilities: inferred,
                },
            };
            // Run cross-horizon pass for every threshold so 2030 <= 2035 <= 2040 remains exact
            for (const t of VALUATION_THRESHOLDS) {
                const k = String(t);
                next = enforceCrossHorizonMonotonicity(next, activeDate, k, next[activeDate].probabilities[k] ?? 0);
            }
            return next;
        });
    };

    const applyScenarioPreset = (mode: 'bear' | 'base' | 'bull') => {
        if (mode === 'base') {
            setCurves(initialForecast.curves);
            return;
        }
        const multiplier = mode === 'bear' ? 0.58 : 1.65;
        setCurves(scaleForecastScenario(initialForecast.curves, multiplier));
    };

    const activeMilestone = analysis?.horizonMilestones?.[activeDate];

    return (
        <div className="w-full flex flex-col gap-6 py-12 border-t border-white/10 mt-20">
            {/* Header & Horizon Selector */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-5">
                <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-[11px] font-mono uppercase tracking-widest text-[var(--primary)]">
                            Probabilistic Category Valuation
                        </span>
                        <Link
                            href="/forecasting"
                            className="inline-flex items-center gap-1 text-[11px] font-mono text-white/45 hover:text-white/80 transition-colors"
                        >
                            <Info className="w-3 h-3 shrink-0" />
                            <span>Pareto Methodology</span>
                        </Link>
                    </div>
                    <h2 className="text-3xl font-serif text-white mb-2">Valuation Forecast</h2>
                    <p className="text-white/60 text-sm sm:text-base leading-relaxed">
                        Probability that the category leader reaches at least each valuation threshold by{' '}
                        <span className="text-white font-mono">{activeMeta.year}</span> (real 2026 USD).
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {isCustomized && (
                        <button
                            type="button"
                            onClick={() => setCurves(initialForecast.curves)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono text-white/80 hover:text-white transition-colors cursor-pointer"
                        >
                            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                            <span>Reset to AI Baseline</span>
                        </button>
                    )}

                    <div
                        className="flex items-center gap-1.5 bg-black/50 p-1.5 rounded-xl border border-white/10"
                        role="tablist"
                        aria-label="Forecast Horizon Year"
                    >
                        {HORIZON_DATES.map((date) => {
                            const meta = HORIZON_META[date];
                            const isActive = activeDate === date;
                            return (
                                <button
                                    key={date}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveDate(date)}
                                    className="px-4 py-2 rounded-lg text-sm font-mono transition-all cursor-pointer"
                                    style={{
                                        backgroundColor: isActive ? meta.color : 'transparent',
                                        color: isActive ? '#050709' : meta.color,
                                        boxShadow: isActive ? `0 0 18px ${meta.color}4D` : 'none',
                                        fontWeight: isActive ? 700 : 500,
                                    }}
                                >
                                    {meta.year}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Live Headline KPI Strip (4 Cards) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {/* 1. Expected Valuation (EV) */}
                <div className="bg-black/40 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-2 overflow-hidden">
                    <div className="flex flex-col items-start gap-1">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-white/50 leading-snug">
                            Expected Val ({activeMeta.year})
                        </span>
                        <span
                            className="text-2xl sm:text-3xl font-serif font-medium tracking-tight"
                            style={{ color: activeMeta.color }}
                        >
                            {formatValuation(metrics.activeEv)}
                        </span>
                    </div>
                    <p className="text-xs text-white/50 leading-snug break-words">
                        {isCustomized ? (
                            <span>
                                {metrics.evDeltaPct >= 0 ? '+' : ''}
                                {metrics.evDeltaPct.toFixed(0)}% vs AI baseline ({formatValuation(metrics.baselineEv)})
                            </span>
                        ) : (
                            <span>Power-law tail-integrated mean</span>
                        )}
                    </p>
                </div>

                {/* 2. Median (P50) & Bull (P90) */}
                <div className="bg-black/40 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-2 overflow-hidden">
                    <div className="flex flex-col items-start gap-1">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-white/50 leading-snug">
                            Median Outcome (P50)
                        </span>
                        <span className="text-2xl sm:text-3xl font-serif font-medium text-white tracking-tight">
                            {formatValuation(metrics.medianVal)}
                        </span>
                    </div>
                    <p className="text-xs text-white/50 leading-snug break-words">
                        90th Pct Bull Case:{' '}
                        <span className="text-white/80 font-mono">{formatValuation(metrics.bullP90Val)}</span>
                    </p>
                </div>

                {/* 3. Unicorn & Decacorn Probability */}
                <div className="bg-black/40 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-2 overflow-hidden">
                    <div className="flex flex-col items-start gap-1">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-white/50 leading-snug">
                            Unicorn Odds ($1B+)
                        </span>
                        <span className="text-2xl sm:text-3xl font-mono font-semibold text-white tracking-tight">
                            {metrics.unicornProb.toFixed(metrics.unicornProb < 10 ? 1 : 0)}%
                        </span>
                    </div>
                    <p className="text-xs text-white/50 leading-snug break-words">
                        Decacorn ($10B+):{' '}
                        <span className="text-white/80 font-mono">
                            {metrics.decacornProb.toFixed(metrics.decacornProb < 10 ? 1 : 0)}%
                        </span>
                    </p>
                </div>

                {/* 4. Time to Unicorn & 2030 -> 2040 Trajectory */}
                <div className="bg-black/40 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-2 overflow-hidden">
                    <div className="flex flex-col items-start gap-1">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-white/50 leading-snug">
                            50% Odds of $1B
                        </span>
                        <span className="text-2xl sm:text-3xl font-mono font-semibold text-white tracking-tight">
                            {metrics.timeToUnicorn === Infinity ? '>2040' : Math.round(metrics.timeToUnicorn)}
                        </span>
                    </div>
                    <p className="text-xs text-white/50 leading-snug break-words">
                        EV Curve:{' '}
                        <span className="text-white/80 font-mono">
                            {formatValuation(metrics.horizonSummaries[0].ev)} &rarr;{' '}
                            {formatValuation(metrics.horizonSummaries[2].ev)}
                        </span>
                    </p>
                </div>
            </div>

            {/* AI Valuation Thesis & Structural Anchors */}
            <div className="bg-[var(--primary)]/[0.07] border border-[var(--primary)]/20 rounded-2xl p-5 sm:p-6 flex flex-col gap-5 overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[var(--primary)] shrink-0" />
                        <h3 className="text-xs font-mono text-[var(--primary)] uppercase tracking-widest">
                            AI Valuation Thesis
                        </h3>
                    </div>

                    {analysis && (
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-mono border border-white/15 bg-black/40 text-white/80 leading-snug">
                                {analysis.archetype}
                            </span>
                            <span
                                className={`px-2.5 py-1 rounded-full text-[11px] font-mono border leading-snug ${getAgiBadgeStyles(
                                    analysis.agiSensitivity
                                )}`}
                            >
                                AGI: {analysis.agiSensitivity}
                            </span>
                        </div>
                    )}
                </div>

                <p className="text-white/85 leading-relaxed text-sm sm:text-base">
                    {aiRationale ||
                        'The AGI Futures forecaster model analyzes bottom-up addressable market bounds, monetization multiples, capital intensity, and AGI transition dynamics for this sector.'}
                </p>

                {analysis && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                        <div className="bg-black/40 border border-white/10 rounded-xl p-4 flex flex-col items-start gap-1.5 overflow-hidden">
                            <span className="text-[11px] font-mono uppercase tracking-wider text-white/45 leading-snug">
                                Addressable Market Anchor
                            </span>
                            <p className="text-xs sm:text-sm text-white/85 leading-snug break-words">
                                {analysis.tamAnchor}
                            </p>
                        </div>

                        <div className="bg-black/40 border border-white/10 rounded-xl p-4 flex flex-col items-start gap-1.5 overflow-hidden">
                            <span className="text-[11px] font-mono uppercase tracking-wider text-white/45 leading-snug">
                                Monetization &amp; Multiple
                            </span>
                            <p className="text-xs sm:text-sm text-white/85 leading-snug break-words">
                                {analysis.revenueModel}
                            </p>
                            <span className="text-[11px] font-mono text-[var(--primary)]/90 leading-snug break-words">
                                {analysis.valuationMultiple}
                            </span>
                        </div>

                        {activeMilestone && (
                            <div className="bg-black/40 border border-white/10 rounded-xl p-4 flex flex-col items-start gap-1.5 overflow-hidden">
                                <span
                                    className="text-[11px] font-mono uppercase tracking-wider leading-snug"
                                    style={{ color: activeMeta.color }}
                                >
                                    {activeMeta.year} Horizon Regime
                                </span>
                                <p className="text-xs sm:text-sm text-white/90 font-medium leading-snug break-words">
                                    {activeMilestone.regime}
                                </p>
                                <p className="text-xs text-white/60 leading-snug break-words">
                                    Target: {activeMilestone.revenueTarget}. {activeMilestone.catalyst}
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Implied Valuation Band Distribution (Fixed 7-Column Grid!) */}
            <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-white/90">
                        Implied Valuation Distribution ({activeMeta.year})
                    </h3>
                    <span className="text-xs text-white/45 leading-snug">
                        Discrete probability of the category leader landing specifically within each band
                    </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-7 gap-2">
                    {VALUATION_BANDS.map((band) => {
                        const prob = impliedBands[band.id] ?? 0;
                        const isModal = band.id === modalBandId && prob > 0;

                        return (
                            <div
                                key={band.id}
                                className={`flex flex-col bg-black/35 border rounded-xl p-3 lg:p-3.5 relative overflow-hidden min-h-[54px] lg:min-h-[96px] transition-colors ${
                                    isModal ? 'border-white/25' : 'border-white/10'
                                }`}
                            >
                                {/* Desktop Vertical Fill */}
                                <div
                                    className={`hidden lg:block absolute bottom-0 left-0 w-full ${activeMeta.barFill} transition-all duration-500 ease-out z-0`}
                                    style={{ height: `${Math.min(100, prob)}%` }}
                                />

                                {/* Mobile Horizontal Fill */}
                                <div
                                    className={`lg:hidden absolute top-0 left-0 h-full ${activeMeta.barFill} transition-all duration-500 ease-out z-0`}
                                    style={{ width: `${Math.min(100, prob)}%` }}
                                />

                                <div className="relative z-10 flex flex-row lg:flex-col items-center lg:items-start justify-between lg:justify-between gap-1.5 w-full h-full">
                                    <span className="text-[11px] font-mono text-white/65 uppercase tracking-wide leading-snug break-words">
                                        {band.label}
                                    </span>
                                    <span className="text-lg lg:text-xl font-mono font-semibold text-white">
                                        {prob < 0.1 && prob > 0 ? '<0.1%' : `${prob.toFixed(1)}%`}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Progressive Disclosure Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {analysis && (
                    <button
                        type="button"
                        onClick={() => setShowDrivers((v) => !v)}
                        className="w-full flex items-center justify-between gap-3 px-5 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white/80 hover:text-white transition-all text-sm font-medium cursor-pointer overflow-hidden"
                    >
                        <span className="flex items-center gap-2 text-left leading-snug">
                            <Building2 className="w-4 h-4 text-[var(--primary)] shrink-0" />
                            <span>
                                {showDrivers ? 'Hide' : 'Inspect'} Comparables, Catalysts &amp; 2030-2040 Table
                            </span>
                        </span>
                        <ChevronDown
                            className={`w-4 h-4 shrink-0 text-white/50 transition-transform duration-300 ${
                                showDrivers ? 'rotate-180' : ''
                            }`}
                        />
                    </button>
                )}

                <button
                    type="button"
                    onClick={() => setIsExpanded((v) => !v)}
                    className={`w-full flex items-center justify-between gap-3 px-5 py-3.5 rounded-xl border transition-all text-sm font-medium cursor-pointer overflow-hidden ${
                        isExpanded
                            ? 'bg-[var(--primary)]/15 border-[var(--primary)]/40 text-white'
                            : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-white/80 hover:text-white'
                    } ${!analysis ? 'sm:col-span-2' : ''}`}
                >
                    <span className="flex items-center gap-2 text-left leading-snug">
                        <Sliders className="w-4 h-4 text-[var(--primary)] shrink-0" />
                        <span>
                            {isExpanded ? 'Hide' : 'Open'} Interactive Curve &amp; Scenario Sandbox
                        </span>
                    </span>
                    <ChevronDown
                        className={`w-4 h-4 shrink-0 text-white/50 transition-transform duration-300 ${
                            isExpanded ? 'rotate-180' : ''
                        }`}
                    />
                </button>
            </div>

            {/* Drawer 1: Grounded Valuation Drivers, Market Comparables, Risks & Horizon Table */}
            {showDrivers && analysis && (
                <div className="flex flex-col gap-6 bg-black/40 border border-white/10 rounded-2xl p-5 sm:p-6 animate-in fade-in slide-in-from-top-2 duration-300 overflow-hidden">
                    {/* Market Comparables */}
                    <div className="flex flex-col gap-3">
                        <h4 className="text-xs font-mono uppercase tracking-widest text-white/50">
                            Market Comparable Anchors
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {analysis.comparables.map((comp) => (
                                <div
                                    key={comp.name}
                                    className="bg-white/[0.03] border border-white/10 rounded-xl p-4 flex flex-col items-start gap-1.5 overflow-hidden"
                                >
                                    <span className="text-sm font-semibold text-white leading-snug break-words">
                                        {comp.name}
                                    </span>
                                    <span className="text-xs font-mono text-[var(--primary)] leading-snug">
                                        {comp.valuation}
                                    </span>
                                    <p className="text-xs text-white/60 leading-relaxed break-words">
                                        {comp.relevance}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Upside Catalysts vs Ceiling Constraints */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-emerald-500/[0.05] border border-emerald-500/20 rounded-xl p-4 sm:p-5 flex flex-col gap-3 overflow-hidden">
                            <div className="flex items-center gap-2 text-emerald-300">
                                <TrendingUp className="w-4 h-4 shrink-0" />
                                <h4 className="text-xs font-mono uppercase tracking-widest">
                                    Right-Tail Upside Catalysts ($10B+)
                                </h4>
                            </div>
                            <ul className="space-y-2 text-xs sm:text-sm text-white/75 leading-relaxed">
                                {analysis.keyCatalysts.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-2">
                                        <span className="text-emerald-400 font-mono mt-0.5">+</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-amber-500/[0.05] border border-amber-500/20 rounded-xl p-4 sm:p-5 flex flex-col gap-3 overflow-hidden">
                            <div className="flex items-center gap-2 text-amber-300">
                                <ShieldAlert className="w-4 h-4 shrink-0" />
                                <h4 className="text-xs font-mono uppercase tracking-widest">
                                    Ceiling Constraints &amp; Downside Risks
                                </h4>
                            </div>
                            <ul className="space-y-2 text-xs sm:text-sm text-white/75 leading-relaxed">
                                {analysis.ceilingConstraints.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-2">
                                        <span className="text-amber-400 font-mono mt-0.5">-</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* AGI Sensitivity Note */}
                    <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 flex flex-col gap-1.5 overflow-hidden">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-white/50">
                            AGI Transition Sensitivity ({analysis.agiSensitivity})
                        </span>
                        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                            {analysis.agiSensitivityNote}
                        </p>
                    </div>

                    {/* Multi-Horizon Trajectory Table */}
                    <div className="flex flex-col gap-2">
                        <h4 className="text-xs font-mono uppercase tracking-widest text-white/50">
                            Multi-Horizon Forecast Summary
                        </h4>
                        <div className="w-full overflow-x-auto rounded-xl border border-white/10">
                            <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                <thead>
                                    <tr className="bg-white/[0.04] border-b border-white/10 text-[11px] font-mono uppercase tracking-wider text-white/50">
                                        <th className="py-3 px-4">Horizon</th>
                                        <th className="py-3 px-4">Expected Val</th>
                                        <th className="py-3 px-4">Median (P50)</th>
                                        <th className="py-3 px-4">Bull (P90)</th>
                                        <th className="py-3 px-4">P(&ge;$100M)</th>
                                        <th className="py-3 px-4">P(&ge;$1B)</th>
                                        <th className="py-3 px-4">P(&ge;$10B)</th>
                                        <th className="py-3 px-4">P(&ge;$100B)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {metrics.horizonSummaries.map((row) => (
                                        <tr
                                            key={row.date}
                                            onClick={() => setActiveDate(row.date)}
                                            className={`border-b border-white/5 last:border-0 cursor-pointer transition-colors ${
                                                row.date === activeDate
                                                    ? 'bg-white/[0.06]'
                                                    : 'hover:bg-white/[0.03]'
                                            }`}
                                        >
                                            <td className="py-3 px-4 font-mono font-semibold" style={{ color: row.color }}>
                                                {row.year}
                                            </td>
                                            <td className="py-3 px-4 font-mono text-white font-semibold">
                                                {formatValuation(row.ev)}
                                            </td>
                                            <td className="py-3 px-4 font-mono text-white/80">
                                                {formatValuation(row.p50)}
                                            </td>
                                            <td className="py-3 px-4 font-mono text-white/80">
                                                {formatValuation(row.p90)}
                                            </td>
                                            <td className="py-3 px-4 font-mono text-white/75">
                                                {row.p100m.toFixed(0)}%
                                            </td>
                                            <td className="py-3 px-4 font-mono text-white/90 font-medium">
                                                {row.p1b.toFixed(row.p1b < 10 ? 1 : 0)}%
                                            </td>
                                            <td className="py-3 px-4 font-mono text-white/75">
                                                {row.p10b.toFixed(row.p10b < 10 ? 1 : 0)}%
                                            </td>
                                            <td className="py-3 px-4 font-mono text-white/65">
                                                {row.p100b < 0.1 && row.p100b > 0
                                                    ? '<0.1%'
                                                    : `${row.p100b.toFixed(row.p100b < 1 ? 2 : 1)}%`}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* Drawer 2: Interactive Cumulative Chart & Scenario Sandbox (Desktop + Mobile!) */}
            {isExpanded && (
                <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-top-2 duration-300">
                    {/* Scenario Presets Toolbar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 bg-black/40 border border-white/10 rounded-2xl p-4">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-mono uppercase tracking-wider text-white/45 mr-1">
                                Stress Test:
                            </span>
                            <button
                                type="button"
                                onClick={() => applyScenarioPreset('bear')}
                                className="px-3 py-1.5 rounded-lg text-xs font-mono border border-amber-400/30 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20 transition-colors cursor-pointer"
                            >
                                Bear Shift
                            </button>
                            <button
                                type="button"
                                onClick={() => applyScenarioPreset('base')}
                                className="px-3 py-1.5 rounded-lg text-xs font-mono border border-white/15 bg-white/5 text-white/85 hover:bg-white/10 transition-colors cursor-pointer"
                            >
                                AI Baseline
                            </button>
                            <button
                                type="button"
                                onClick={() => applyScenarioPreset('bull')}
                                className="px-3 py-1.5 rounded-lg text-xs font-mono border border-emerald-400/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                            >
                                Bull Shift
                            </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-white/50">
                            {isCustomized && (
                                <span className="inline-flex items-center gap-1.5 text-white/70">
                                    <span className="w-4 h-0.5 border-t border-dashed border-white/55 inline-block" />
                                    AI Baseline Ghost
                                </span>
                            )}
                            <span>Monotonic across scale &amp; time (2030 &le; 2035 &le; 2040)</span>
                        </div>
                    </div>

                    {/* Desktop Interactive SVG Chart */}
                    <div className="hidden lg:flex w-full bg-black/45 border border-white/10 rounded-2xl p-6 md:p-8 flex-col gap-6 relative">
                        <div className="flex w-full mt-8 mb-20 pr-12 lg:pr-16">
                            <div className="flex-1 h-[360px] relative ml-12 lg:ml-16 border-l border-b border-white/10">
                                <div className="absolute -top-6 -right-6 z-40">
                                    <div className="flex items-center gap-1.5 bg-black/70 p-1.5 rounded-xl border border-white/10">
                                        {HORIZON_DATES.map((date) => {
                                            const meta = HORIZON_META[date];
                                            const isActive = activeDate === date;
                                            return (
                                                <button
                                                    key={`inner-${date}`}
                                                    type="button"
                                                    onClick={() => setActiveDate(date)}
                                                    className="px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer"
                                                    style={{
                                                        backgroundColor: isActive ? meta.color : 'transparent',
                                                        color: isActive ? '#050709' : meta.color,
                                                        fontWeight: isActive ? 700 : 500,
                                                    }}
                                                >
                                                    {meta.year}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <ForecastChart
                                    curves={curves}
                                    baselineCurve={baselineCurve}
                                    showBaselineGhost={isCustomized}
                                    activeDate={activeDate}
                                    onDragPoint={handleProbabilityChange}
                                    onDateSelect={setActiveDate}
                                />

                                {/* Y-Axis Labels */}
                                <div className="absolute -left-12 h-[370px] -top-1.5 flex flex-col justify-between items-end pointer-events-none">
                                    <span className="text-xs text-white/40 font-mono leading-none">100%</span>
                                    <span className="text-xs text-white/40 font-mono leading-none">75%</span>
                                    <span className="text-xs text-white/40 font-mono leading-none">50%</span>
                                    <span className="text-xs text-white/40 font-mono leading-none">25%</span>
                                    <span className="text-xs text-white/40 font-mono leading-none">0%</span>
                                </div>

                                {/* Y-Axis Title */}
                                <div className="absolute -left-24 lg:-left-28 top-1/2 -translate-y-1/2 -rotate-90 origin-center text-xs text-white/35 tracking-widest uppercase pointer-events-none">
                                    Cumulative Prob
                                </div>
                            </div>
                        </div>

                        {/* Quick Anchor Inputs */}
                        <div className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-6 mt-2">
                            <h3 className="text-xs font-mono text-white/70 mb-2 uppercase tracking-widest">
                                Quick Anchor Calibration ({activeMeta.year})
                            </h3>
                            <p className="text-xs sm:text-sm text-white/45 mb-5 leading-relaxed">
                                Adjust any core milestone below to automatically fit a log-linear heavy-tail curve across all six thresholds and sync cross-horizon constraints.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                {[1e7, 1e9, 1e11].map((t) => {
                                    const valStr = String(t);
                                    const explicitVal = activeCurve.probabilities[valStr];
                                    const displayVal =
                                        explicitVal !== undefined ? Number(explicitVal).toFixed(1) : '';

                                    let helperText = '';
                                    if (t === 1e7) helperText = 'Category validates commercially beyond early prototypes.';
                                    if (t === 1e9) helperText = 'Dominant category leader crosses $1B unicorn scale.';
                                    if (t === 1e11) helperText = 'Global generational infrastructure ($100B+ centicorn).';

                                    return (
                                        <div key={t} className="flex flex-col gap-2.5 overflow-hidden">
                                            <div className="flex flex-col gap-1">
                                                <label className="text-sm font-semibold text-white/90">
                                                    &ge; {THRESHOLD_LABELS[valStr]} Odds
                                                </label>
                                                <span className="text-xs text-white/45 leading-snug">
                                                    {helperText}
                                                </span>
                                            </div>
                                            <div className="relative">
                                                <input
                                                    type="number"
                                                    min="0"
                                                    max="100"
                                                    step="0.5"
                                                    value={displayVal}
                                                    onChange={(e) => handleQuickAnchorChange(valStr, e.target.value)}
                                                    className="w-full bg-black/50 border border-white/20 rounded-lg px-4 py-2.5 text-white font-mono text-sm focus:border-[var(--primary)] focus:outline-none transition-colors pr-10"
                                                />
                                                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/35 text-xs font-mono">
                                                    %
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Mobile & Tablet Interactive Curve + Touch Sliders */}
                    <div className="lg:hidden w-full bg-black/45 border border-white/10 rounded-2xl p-5 flex flex-col gap-5">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-mono uppercase tracking-wider text-white/50">
                                Cumulative Survival Curve ({activeMeta.year})
                            </span>
                            <p className="text-xs text-white/45 leading-snug">
                                Drag any threshold slider below to test your own conviction. Monotonicity across scale and horizons updates live.
                            </p>
                        </div>

                        {/* Compact Responsive SVG Sparkline */}
                        <div className="w-full h-40 bg-black/40 border border-white/10 rounded-xl p-3">
                            <MobileCurvePreview
                                curves={curves}
                                baselineCurve={baselineCurve}
                                showBaselineGhost={isCustomized}
                                activeDate={activeDate}
                            />
                        </div>

                        {/* 6-Threshold Touch Sliders */}
                        <div className="space-y-4">
                            {VALUATION_THRESHOLDS.map((t) => {
                                const key = String(t);
                                const prob = activeCurve.probabilities[key] ?? 0;
                                const baseProb = baselineCurve.probabilities[key] ?? 0;

                                return (
                                    <div key={key} className="flex flex-col gap-1.5">
                                        <div className="flex items-center justify-between gap-2 text-xs font-mono">
                                            <span className="text-white/80 font-semibold">
                                                &ge; {THRESHOLD_LABELS[key]}
                                            </span>
                                            <div className="flex items-center gap-2">
                                                {isCustomized && Math.abs(prob - baseProb) > 0.05 && (
                                                    <span className="text-[11px] text-white/40">
                                                        AI: {baseProb.toFixed(1)}%
                                                    </span>
                                                )}
                                                <span className="text-white font-semibold" style={{ color: activeMeta.color }}>
                                                    {prob.toFixed(1)}%
                                                </span>
                                            </div>
                                        </div>
                                        <input
                                            type="range"
                                            min={0}
                                            max={100}
                                            step={t >= 1e11 ? 0.1 : 0.5}
                                            value={prob}
                                            onChange={(e) => handleProbabilityChange(key, Number(e.target.value))}
                                            aria-label={`Probability of reaching at least ${THRESHOLD_LABELS[key]} by ${activeMeta.year}`}
                                            className="w-full accent-[var(--primary)] cursor-pointer"
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Resolution Criteria Glossary */}
                    <div className="pt-4 border-t border-white/10 text-xs sm:text-sm text-white/45 leading-relaxed max-w-4xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p>
                            <span className="text-white/75 font-medium">Resolution Criteria:</span> Category leader equals the highest-valued company whose core product matches this thesis taxonomy, measured in real 2026 USD via public market cap, credible private financing, or acquisition price on or before each horizon date.
                        </p>
                        <Link
                            href="/forecasting"
                            className="shrink-0 text-xs font-mono text-[var(--primary)] hover:underline"
                        >
                            Full Methodology &rarr;
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}

// ==========================================
// Compact Mobile SVG Preview
// ==========================================

function MobileCurvePreview({
    curves,
    baselineCurve,
    showBaselineGhost,
    activeDate,
}: {
    curves: Record<HorizonDate, ForecastCurve>;
    baselineCurve: ForecastCurve;
    showBaselineGhost: boolean;
    activeDate: HorizonDate;
}) {
    const minLog = Math.log10(1e7);
    const maxLog = Math.log10(1e12);
    const logRange = maxLog - minLog;
    const width = 320;
    const height = 110;
    const padX = 18;
    const padTop = 10;
    const padBottom = 22;
    const innerW = width - padX * 2;
    const innerH = height - padTop - padBottom;

    const getX = (val: number) => padX + ((Math.log10(val) - minLog) / logRange) * innerW;
    const getY = (prob: number) => padTop + innerH - (prob / 100) * innerH;

    const toPath = (probs: Record<string, number>) =>
        VALUATION_THRESHOLDS.map((t, i) => {
            const x = getX(t);
            const y = getY(probs[String(t)] ?? 0);
            return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)},${y.toFixed(1)}`;
        }).join(' ');

    const activeColor = HORIZON_META[activeDate].color;

    return (
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
            {[0, 50, 100].map((p) => (
                <line
                    key={p}
                    x1={padX}
                    y1={getY(p)}
                    x2={width - padX}
                    y2={getY(p)}
                    stroke="rgba(255,255,255,0.08)"
                    strokeDasharray="3 3"
                />
            ))}

            {HORIZON_DATES.filter((d) => d !== activeDate).map((d) => (
                <path
                    key={d}
                    d={toPath(curves[d].probabilities)}
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1.5"
                />
            ))}

            {showBaselineGhost && (
                <path
                    d={toPath(baselineCurve.probabilities)}
                    fill="none"
                    stroke="rgba(255,255,255,0.55)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                />
            )}

            <path
                d={toPath(curves[activeDate].probabilities)}
                fill="none"
                stroke={activeColor}
                strokeWidth="2.5"
                strokeLinejoin="round"
            />

            {VALUATION_THRESHOLDS.map((t) => {
                const x = getX(t);
                const y = getY(curves[activeDate].probabilities[String(t)] ?? 0);
                return (
                    <g key={t}>
                        <circle cx={x} cy={y} r="3.5" fill={activeColor} />
                        <text
                            x={x}
                            y={height - 4}
                            textAnchor="middle"
                            fill="rgba(255,255,255,0.5)"
                            fontSize="9"
                            className="font-mono"
                        >
                            {THRESHOLD_LABELS[String(t)]}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}

// ==========================================
// Desktop Interactive SVG Chart
// ==========================================

function ForecastChart({
    curves,
    baselineCurve,
    showBaselineGhost,
    activeDate,
    onDragPoint,
    onDateSelect,
}: {
    curves: Record<HorizonDate, ForecastCurve>;
    baselineCurve: ForecastCurve;
    showBaselineGhost: boolean;
    activeDate: HorizonDate;
    onDragPoint: (ts: string, val: number) => void;
    onDateSelect: (d: HorizonDate) => void;
}) {
    const [draggingNode, setDraggingNode] = useState<string | null>(null);
    const svgRef = useRef<SVGSVGElement>(null);

    const minLog = Math.log10(1e7);
    const maxLog = Math.log10(1e12);
    const logRange = maxLog - minLog;

    const getX = (val: number, width: number) => ((Math.log10(val) - minLog) / logRange) * width;
    const getY = (prob: number, height: number) => height - (prob / 100) * height;

    const handlePointerMove = (e: React.PointerEvent<SVGSVGElement | HTMLDivElement>) => {
        if (!draggingNode || !svgRef.current) return;
        const rect = svgRef.current.getBoundingClientRect();
        const yPos = e.clientY - rect.top;

        let newProb = 100 - (yPos / rect.height) * 100;
        newProb = Math.max(0, Math.min(100, newProb));
        newProb = Math.round(newProb * 10) / 10;

        onDragPoint(draggingNode, newProb);
    };

    const buildLinePath = (probs: Record<string, number>, width: number, height: number) => {
        const points = VALUATION_THRESHOLDS.map((t) => {
            const prob = probs[String(t)] ?? 0;
            return { x: getX(t, width), y: getY(prob, height) };
        });
        return `M ${points.map((p) => `${p.x},${p.y}`).join(' L ')}`;
    };

    const activeColor = HORIZON_META[activeDate].color;
    const activeLinePath = buildLinePath(curves[activeDate].probabilities, 1000, 400);
    const activeAreaPath = `${activeLinePath} L 1000,400 L 0,400 Z`;

    return (
        <div
            className="w-full h-full relative isolate"
            onPointerMove={handlePointerMove}
            onPointerUp={() => setDraggingNode(null)}
            onPointerLeave={() => setDraggingNode(null)}
            onPointerCancel={() => setDraggingNode(null)}
        >
            <svg
                ref={svgRef}
                className="w-full h-full overflow-visible touch-none pointer-events-auto cursor-crosshair"
                viewBox="0 0 1000 400"
                preserveAspectRatio="none"
            >
                <defs>
                    <linearGradient id="activeForecastFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={activeColor} stopOpacity="0.22" />
                        <stop offset="100%" stopColor={activeColor} stopOpacity="0.01" />
                    </linearGradient>
                </defs>

                {/* Horizontal Grid Lines */}
                {[25, 50, 75, 100].map((p) => (
                    <line
                        key={p}
                        x1="0"
                        y1={getY(p, 400)}
                        x2="1000"
                        y2={getY(p, 400)}
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                    />
                ))}

                {/* Vertical Grid Lines */}
                {VALUATION_THRESHOLDS.map((t) => (
                    <line
                        key={t}
                        x1={getX(t, 1000)}
                        y1="0"
                        x2={getX(t, 1000)}
                        y2="400"
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                    />
                ))}

                {/* Subtle Area Fill under Active Curve */}
                <path d={activeAreaPath} fill="url(#activeForecastFill)" className="pointer-events-none" />

                {/* Inactive Horizon Curves */}
                {HORIZON_DATES.filter((d) => d !== activeDate).map((d) => (
                    <path
                        key={`path-${d}`}
                        d={buildLinePath(curves[d].probabilities, 1000, 400)}
                        fill="none"
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        className="transition-all duration-300 pointer-events-none"
                    />
                ))}

                {/* AI Baseline Ghost Overlay when User Modifies Curve */}
                {showBaselineGhost && (
                    <path
                        d={buildLinePath(baselineCurve.probabilities, 1000, 400)}
                        fill="none"
                        stroke="rgba(255,255,255,0.55)"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                        strokeLinejoin="round"
                        className="pointer-events-none"
                    />
                )}

                {/* Active Curve */}
                <path
                    d={activeLinePath}
                    fill="none"
                    stroke={activeColor}
                    strokeWidth="3"
                    strokeLinejoin="round"
                    className="transition-all duration-200 pointer-events-none"
                />

                {/* Draggable Nodes */}
                {VALUATION_THRESHOLDS.map((t) => {
                    const prob = curves[activeDate].probabilities[String(t)] ?? 0;
                    const cx = getX(t, 1000);
                    const cy = getY(prob, 400);
                    const isDragging = draggingNode === String(t);

                    return (
                        <g
                            key={t}
                            transform={`translate(${cx}, ${cy})`}
                            className="cursor-grab active:cursor-grabbing group"
                        >
                            <circle
                                r="30"
                                fill="transparent"
                                className="cursor-pointer pointer-events-auto touch-none"
                                onPointerDown={(e) => {
                                    setDraggingNode(String(t));
                                    (e.target as Element).setPointerCapture(e.pointerId);
                                    e.stopPropagation();
                                }}
                                onPointerUp={(e) => {
                                    setDraggingNode(null);
                                    (e.target as Element).releasePointerCapture(e.pointerId);
                                    e.stopPropagation();
                                }}
                            />
                            <circle
                                r={isDragging ? 9 : 6.5}
                                fill={activeColor}
                                className="transition-all drop-shadow-md pointer-events-none"
                            />
                            <circle
                                r={isDragging ? 4 : 3}
                                fill="#050709"
                                className="pointer-events-none"
                            />
                            <text
                                y="-18"
                                textAnchor="middle"
                                fill="white"
                                fontSize="12"
                                className={`font-mono transition-opacity pointer-events-none ${
                                    isDragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                                }`}
                            >
                                {prob.toFixed(1)}%
                            </text>
                        </g>
                    );
                })}
            </svg>

            {/* Overlaid Clickable Year Labels */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                {HORIZON_DATES.map((d) => {
                    const meta = HORIZON_META[d];
                    const textLabelT = meta.year === '2030' ? 1e7 : meta.year === '2035' ? 1e8 : 1e9;
                    const yVal = curves[d].probabilities[String(textLabelT)] ?? 0;
                    const isActive = d === activeDate;
                    const leftPct = getX(textLabelT, 100);
                    const topPct = getY(yVal, 100);

                    return (
                        <button
                            key={`label-html-${d}`}
                            type="button"
                            className={`absolute font-mono transition-all drop-shadow-md -translate-y-6 ${
                                meta.year === '2030' ? 'translate-x-2' : '-translate-x-1/2'
                            } ${
                                isActive ? 'text-sm font-bold' : 'text-xs opacity-75 hover:opacity-100'
                            } pointer-events-auto cursor-pointer focus:outline-none`}
                            style={{
                                left: `${leftPct}%`,
                                top: `${topPct}%`,
                                color: meta.color,
                            }}
                            onClick={() => onDateSelect(d)}
                        >
                            {meta.year}
                        </button>
                    );
                })}
            </div>

            {/* X-Axis Threshold Labels & Direct Numeric Inputs */}
            <div className="absolute -bottom-16 w-full flex justify-between px-2 h-16 pointer-events-none">
                {VALUATION_THRESHOLDS.map((t) => {
                    const prob = curves[activeDate].probabilities[String(t)] ?? 0;
                    return (
                        <div
                            key={t}
                            className="absolute flex flex-col items-center -translate-x-1/2"
                            style={{ left: `${getX(t, 100)}%` }}
                        >
                            <span className="text-xs text-white/55 font-mono mb-2.5">
                                &ge;{THRESHOLD_LABELS[String(t)]}
                            </span>
                            <div className="relative pointer-events-auto z-20">
                                <ForecastInput prob={prob} t={t} onDragPoint={onDragPoint} />
                                <span className="absolute -right-3.5 top-1/2 -translate-y-1/2 text-white/35 text-xs font-mono pointer-events-none">
                                    %
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Below X-Axis Title */}
            <div className="absolute -bottom-24 w-full flex justify-center text-[11px] font-mono text-white/35 tracking-widest uppercase pointer-events-none">
                Category Leader Valuation (Log Scale, Real 2026 USD)
            </div>
        </div>
    );
}

// ==========================================
// Numeric Threshold Input
// ==========================================

function ForecastInput({
    prob,
    t,
    onDragPoint,
}: {
    prob: number;
    t: ValuationThreshold;
    onDragPoint: (ts: string, val: number) => void;
}) {
    const [localValue, setLocalValue] = useState(prob.toFixed(1));

    useEffect(() => {
        setLocalValue(prob.toFixed(1));
    }, [prob]);

    const commitChange = () => {
        if (localValue === '') {
            setLocalValue(prob.toFixed(1));
            return;
        }
        let num = Math.max(0, Math.min(100, Number(localValue)));
        num = Math.round(num * 10) / 10;

        if (!isNaN(num)) {
            setLocalValue(num.toFixed(1));
            onDragPoint(String(t), num);
        } else {
            setLocalValue(prob.toFixed(1));
        }
    };

    return (
        <input
            type="number"
            min="0"
            max="100"
            step={t >= 1e11 ? '0.1' : '0.5'}
            value={localValue}
            onChange={(e) => setLocalValue(e.target.value)}
            onBlur={commitChange}
            onKeyDown={(e) => e.key === 'Enter' && commitChange()}
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            aria-label={`Probability for ${THRESHOLD_LABELS[String(t)]}`}
            className="w-[4.5rem] h-[2.1rem] text-center bg-black/60 border border-white/20 rounded-md text-white font-mono text-xs focus:border-[var(--primary)] focus:outline-none focus:ring-1 focus:ring-[var(--primary)] pointer-events-auto transition-colors"
        />
    );
}
