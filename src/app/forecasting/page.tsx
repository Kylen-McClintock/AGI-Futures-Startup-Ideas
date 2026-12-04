import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: { canonical: "/forecasting" },
    openGraph: { title: "AGI Futures | Forecasting Methodology", description: "The structural rationale behind the AGI Futures Live Forecasts feed and our AI-driven venture metrics for Expected Valuation.", url: "/forecasting" },
    title: "AGI Futures | Forecasting Methodology",
    description: "The structural rationale behind the AGI Futures Live Forecasts feed and our AI-driven venture metrics for Expected Valuation.",
};

export default function ForecastingMethodologyPage() {
    return (
        <main className="min-h-screen bg-[#07090A] text-white selection:bg-[#3bf4a4]/30">
            {/* Content Container */}
            <div className="max-w-3xl mx-auto px-6 py-32 space-y-16">
                
                {/* Header */}
                <div className="space-y-6">
                    <h1 className="text-5xl md:text-6xl font-serif tracking-tight text-white glow-text">
                        Forecasting <span className="italic text-[#3bf4a4]">Methodology</span>
                    </h1>
                    <p className="text-xl text-white/70 font-light leading-relaxed">
                        The structural architecture behind our <strong className="text-[#3bf4a4]">Live Forecasts Feed</strong> and the generative math powering the <strong className="text-white">Expected Valuation</strong> metrics for Startup Ideas.
                    </p>
                </div>

                <div className="h-px w-full bg-gradient-to-r from-white/10 via-white/5 to-transparent" />

                <div className="prose prose-invert prose-lg max-w-none prose-headings:font-serif prose-headings:font-medium prose-p:font-light prose-p:text-white/70 prose-a:text-[#3bf4a4]">
                    <h2 className="text-[#3bf4a4]">Part I: The Live Forecasts Engine</h2>
                    <p>
                        The AGI Futures <Link href="/forecasts/live">Forecasts section</Link> is a high-signal layer for frontier judgment. It structurally moves beyond the short-term mechanics of a typical binary prediction market (which often trends toward casino mechanics) into the multidimensional modeling required to navigate the AGI transition.
                    </p>
                    
                    <h3>Conditions as First-Class Objects</h3>
                    <p>
                        Determining <em>what</em> will happen is often less useful than determining <em>why</em>. In our schema, <strong>Conditions</strong> ("If X occurs by 2030...") are treated as first-class architectural objects explicitly decoupled from the predicted outcome. This forces the isolation of specific variables, enabling forecasters to explicitly model critical dependencies—like geopolitical interventions, specific model scaling capabilities, or compute bottlenecks—without confounding them with the ultimate timeline.
                    </p>

                    <h3>Continuous Probability Distributions</h3>
                    <p>
                        Most prediction interfaces compress reality into simple "Yes/No" binaries. Our architecture is built natively for continuous time horizons and dimensional magnitudes. When estimating the arrival year of a breakthrough, users aren't guessing a single date; they are equipped to draw rich probability distributions across time (e.g., plotting a bell curve that peaks in 2032 but maintains a heavy tail stretching into the 2040s) and bucket their convictions across infinite scenarios.
                    </p>

                    <h3>Algorithmic Curation via Impact Scoring</h3>
                    <p>
                        Pure volume-based sorting in prediction networks naturally favors trivial, high-frequency questions with fast feedback loops. To deliberately maintain a civilization-scale feed, discovery is curated via a compound <strong>Importance Score</strong>. This creates a 50/50 weighted blend between an objective AI assessment of the forecast's macroscopic economic/geopolitical impact, and the decentralized, subjective importance ratings of the human builder network.
                    </p>

                    <hr className="my-16 border-white/10" />

                    <h2 className="text-[#10b981]">Part II: Startup Idea Valuation Forecasts</h2>
                    <p>
                        Every startup blueprint in the library carries a bespoke, bottom-up probabilistic valuation model across three horizons (2030, 2035, and 2040 in real 2026 USD). Each curve is calibrated against addressable market bounds, monetization multiples, public/private comparable anchors, regulatory or clinical timelines, and AGI transition sensitivity (Tailwind, Physical &amp; Trust Shield, Mixed, or Lab-Absorption Risk).
                    </p>

                    <h3 className="mt-12">1. Expected Valuation (Piecewise-Pareto Tail Integration)</h3>
                    <p>
                        Venture valuations follow steep power laws across orders of magnitude, so naive arithmetic band midpoints systematically overstate expected value. Instead, we compute the exact mathematical expectation directly from the cumulative survival curve S(v) = P(Valuation &ge; v) using the tail-integral identity:
                    </p>
                    <ol>
                        <li><strong>Six Monotonic Breakpoints:</strong> Each horizon defines strictly non-increasing cumulative attainment odds at $10M, $100M, $1B, $10B, $100B, and $1T, and strictly non-decreasing odds across time (2030 &le; 2035 &le; 2040).</li>
                        <li><strong>Exact Log-Linear Power-Law Segments:</strong> Across each order-of-magnitude decade [A, 10A], we fit the exact local Pareto survival curve S(v) = S(A)(v/A)^(-alpha) connecting the two endpoints and integrate it analytically. This ensures strict first-order stochastic dominance: raising any probability node always increases Expected Valuation.</li>
                        <li><strong>Disciplined Lower and Upper Tails:</strong> Categories below $10M receive a conservative $1.5M residual mean rather than $5M, and $1T+ outcomes are regularized to a $1.5T conditional mean so extreme tail hypotheses cannot distort realistic comparisons.</li>
                        <li><strong>Median (P50) &amp; Bull Case (P90):</strong> Because power-law means are pulled upward by rare $100B+ outcomes, every blueprint displays both Expected Valuation and log-interpolated Median (P50) and 90th-percentile (P90) outcomes side by side.</li>
                    </ol>

                    <h3 className="mt-12">2. Time to Unicorn ($1B+ at 50% Odds)</h3>
                    <p>
                        Expected Valuation captures right-tail convexity (favoring high-upside DeepTech and infrastructure theses). To balance this, we also measure velocity: the interpolated year when cumulative probability of a $1B+ category leader crosses 50%.
                    </p>
                    <h3>The Math</h3>
                    <ol>
                        <li><strong>Isolate the $1B Trajectory:</strong> We extract P(Valuation &ge; $1B) across 2026 (greenfield baseline), 2030, 2035, and 2040.</li>
                        <li><strong>Find the Crossover Window:</strong> We locate the exact horizon interval where unicorn probability crosses 50%.</li>
                        <li><strong>Linear Interpolation:</strong> We interpolate the fractional crossing year inside that interval. If a thesis stays below 50% unicorn odds through 2040, Time to Unicorn is reported as &gt;2040.</li>
                    </ol>

                    <h2 className="mt-16 text-[#3bf4a4]">Future State: Aggregate Models</h2>
                    <p>
                        Currently, these curves are generated purely by localized sovereign AI models (specifically structured Large Language Models processing our raw thesis parameters). In the future, this data will represent an aggregate blend of our internal AI forecasting engines mixed with real-time prediction market data from human speculators and operators.
                    </p>
                </div>
            </div>
        </main>
    );
}
