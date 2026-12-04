import type {
    CategoryForecast,
    ForecastAnalysis,
    ForecastData,
    HorizonDate,
} from '@/types/forecast';

export type { ForecastData, ForecastAnalysis };

const MODEL_UPDATED_AT = '2026-11-28T00:00:00.000Z';

type CurveTuple = [number, number, number, number, number, number]; // [$10M, $100M, $1B, $10B, $100B, $1T]

function buildProbabilities([p10m, p100m, p1b, p10b, p100b, p1t]: CurveTuple): Record<string, number> {
    return {
        '10000000': p10m,
        '100000000': p100m,
        '1000000000': p1b,
        '10000000000': p10b,
        '100000000000': p100b,
        '1000000000000': p1t,
    };
}

function buildForecast(
    slug: string,
    curves: Record<HorizonDate, CurveTuple>
): CategoryForecast {
    return {
        id: `fc_${slug}_v2`,
        targetIdeaSlug: slug,
        sourceType: 'AI',
        updatedAt: MODEL_UPDATED_AT,
        curves: {
            '2030-01-01': {
                horizonDate: '2030-01-01',
                probabilities: buildProbabilities(curves['2030-01-01']),
            },
            '2035-01-01': {
                horizonDate: '2035-01-01',
                probabilities: buildProbabilities(curves['2035-01-01']),
            },
            '2040-01-01': {
                horizonDate: '2040-01-01',
                probabilities: buildProbabilities(curves['2040-01-01']),
            },
        },
    };
}

export const forecastDatabase: Record<string, ForecastData> = {
    housegraph: {
        forecast: buildForecast('housegraph', {
            '2030-01-01': [78, 46, 16, 2.5, 0.1, 0],
            '2035-01-01': [92, 74, 46, 15, 2.0, 0.08],
            '2040-01-01': [96, 86, 68, 34, 7.5, 0.45],
        }),
        aiRationale:
            'U.S. residential real estate transfers $1.5T in annual volume and roughly $170B in commissions, giving HouseGraph one of the largest commercial fee pools in the library. Near-term brokerage licensing and MLS friction hold 2030 unicorn odds to 16%, but a persistent property graph that handles touring, Q&A, negotiation, and post-close maintenance supports a strong 2035 to 2040 decacorn and centicorn tail.',
        analysis: {
            archetype: 'Transaction Layer & Asset Graph',
            tamAnchor: '$170B/yr U.S. commissions across $1.5T annual home sales',
            revenueModel: '0.75% to 1.5% transaction fee + post-close property graph SaaS and insurance/refi rails',
            valuationMultiple: '8x to 14x net revenue (marketplace + proprietary property data)',
            agiSensitivity: 'Tailwind',
            agiSensitivityNote:
                'Multimodal voice and vision agents collapse showing and coordination labor toward zero, while the verified permit, receipt, and inspection graph per home compounds into a durable physical data moat.',
            keyCatalysts: [
                'Post-NAR commission unbundling pushes sellers and homebuilders toward sub-1.5% AI-assisted closings.',
                'Homebuilders and institutional SFR portfolios adopt HouseGraph across thousands of listings first, seeding the property graph.',
                'Post-close persistence turns one-off closings into recurring title, insurance, warranty, and home-equity lead capture.',
            ],
            ceilingConstraints: [
                'State-by-state brokerage regulations, MLS data restrictions, and entrenched local agent relationships slow initial adoption.',
                'Zillow, CoStar, and Compass control massive consumer traffic and can bundle competing AI listing agents.',
                'High-stakes, infrequent consumer purchases create emotional resistance to removing human representation early.',
            ],
            comparables: [
                { name: 'CoStar Group', valuation: '~$30B', relevance: 'Proves proprietary property intelligence commands premium software multiples.' },
                { name: 'Zillow Group', valuation: '~$18B', relevance: 'Shows consumer traffic floor and historical difficulty capturing full transaction fees.' },
                { name: 'Compass', valuation: '~$4B', relevance: 'Illustrates margin compression when operating as a traditional agent-heavy brokerage.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Homebuilder, iBuyer & Direct-Seller Wedge',
                    revenueTarget: '$30M to $120M net revenue',
                    catalyst: 'Self-guided AI showings and verified property dossiers clear early state compliance hurdles.',
                },
                '2035-01-01': {
                    regime: 'National Transaction & Property Graph Standard',
                    revenueTarget: '$250M to $900M net revenue',
                    catalyst: 'Direct buyer-seller agent negotiation captures meaningful share of U.S. residential volume.',
                },
                '2040-01-01': {
                    regime: 'Global Residential Asset Operating System',
                    revenueTarget: '$1.5B to $6B+ net revenue',
                    catalyst: 'Persistent home digital twins power closing, insurance, maintenance, and financing globally.',
                },
            },
        },
    },

    'public-ai': {
        forecast: buildForecast('public-ai', {
            '2030-01-01': [84, 58, 24, 3.8, 0.15, 0],
            '2035-01-01': [95, 82, 58, 20, 2.6, 0.08],
            '2040-01-01': [98, 90, 76, 36, 6.8, 0.3],
        }),
        aiRationale:
            'Governments spend over $650B annually on public-sector IT and cannot legally outsource democratic accountability to opaque private black boxes. Public AI carries high 2030 to 2040 category-leader odds because sticky, multi-year sovereign contracts compound around law-encoded jurisdiction graphs, though geopolitical fragmentation across national blocs moderates single-winner $1T probability.',
        analysis: {
            archetype: 'Sovereign B2G Infrastructure',
            tamAnchor: '$650B+/yr global government IT, civic workflow, and sovereign AI spend',
            revenueModel: 'Multi-year sovereign platform licenses + metered agent routing, audit, and implementation contracts',
            valuationMultiple: '12x to 22x ARR (sticky defense/gov-grade software with high net retention)',
            agiSensitivity: 'Physical & Trust Shield',
            agiSensitivityNote:
                'As frontier models commoditize, legal accountability, statute-grounded retrieval, audit trails, and citizen preference governance become the scarce bottleneck that foundation labs refuse to absorb directly.',
            keyCatalysts: [
                'Municipal and national agencies mandate auditable, sovereign AI wrappers before deploying frontier agents in benefits and permitting.',
                'Model-agnostic routing lets governments swap underlying LLMs without losing institutional memory or compliance workflows.',
                'Expansion from internal civil-service copilots into machine-readable citizen participation and procurement execution.',
            ],
            ceilingConstraints: [
                'Sovereign procurement favors domestic champions, splitting global TAM across U.S., EU, UK, and Asian vendors.',
                'Slow legislative appropriation cycles and forward-deployed engineering needs limit pure self-serve margins early.',
                'Palantir, Microsoft Government Cloud, and national defense primes compete aggressively for core agency budgets.',
            ],
            comparables: [
                { name: 'Palantir', valuation: '~$150B+', relevance: 'Upper benchmark for mission-critical sovereign operating software with deep institutional lock-in.' },
                { name: 'Axon', valuation: '~$45B', relevance: 'Demonstrates compounding multi-decade public-sector net revenue retention.' },
                { name: 'Tyler Technologies', valuation: '~$24B', relevance: 'Floor benchmark for deeply embedded municipal and state administrative software.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Anchor Municipal & National Agency Deployments',
                    revenueTarget: '$50M to $180M ARR',
                    catalyst: 'Live permitting, procurement, and benefits workflows prove auditability and cost savings.',
                },
                '2035-01-01': {
                    regime: 'Multi-Country Sovereign AI Control Plane',
                    revenueTarget: '$400M to $1.5B ARR',
                    catalyst: 'Standardized jurisdiction graphs deploy across dozens of OECD cities and federal ministries.',
                },
                '2040-01-01': {
                    regime: 'Default Civic Intelligence Infrastructure',
                    revenueTarget: '$2B to $8B+ ARR',
                    catalyst: 'Runs core statutory, administrative, and citizen-preference layers across allied democracies.',
                },
            },
        },
    },

    homequote: {
        forecast: buildForecast('homequote', {
            '2030-01-01': [86, 56, 22, 3.5, 0.15, 0],
            '2035-01-01': [94, 78, 52, 18, 2.5, 0.1],
            '2040-01-01': [97, 88, 70, 34, 6.5, 0.35],
        }),
        aiRationale:
            'Home services is a $520B to $1T market crippled by unpaid in-person estimates that waste roughly $95 in truck and estimator cost per booked job. Because HomeQuote monetizes with a 14% take rate plus $199/mo provider SaaS and builds a proprietary video-to-actual-labor dataset, it has one of the cleanest software-to-physical paths to $1B by 2035 and $10B+ by 2040.',
        analysis: {
            archetype: 'AI-Scoped Physical Services Marketplace',
            tamAnchor: '$520B (2023) to $1.03T (2030) home services; $278B on-demand residential wedge',
            revenueModel: '14% marketplace take rate on guaranteed-scope bookings + $199/mo auto-bid provider SaaS',
            valuationMultiple: '6x to 11x net revenue (high-margin transactional marketplace + route density moat)',
            agiSensitivity: 'Tailwind',
            agiSensitivityNote:
                'Falling multimodal video and LiDAR inference costs drive scoping cost below $0.25 per booked job, while ground-truth variance data between phone walkthroughs and actual crew hours compounds locally.',
            keyCatalysts: [
                'Guided mobile walkthroughs hit under 8% labor-hour variance on cleaning, painting, and plumbing jobs, eliminating estimator visits.',
                'Calendar-aware provider pricing agents fill route-density gaps automatically, lifting crew utilization over 20%.',
                'Expansion from residential turnover and maintenance into high-ticket roofing, HVAC, and remodeling projects.',
            ],
            ceilingConstraints: [
                'Metro-by-metro supply onboarding and local crew quality assurance require disciplined regional operations.',
                'Scope-guarantee disputes on hidden physical defects (sub-wall plumbing or electrical) can compress net take margin if poorly buffered.',
                'ServiceTitan, Thumbtack, and Home Depot Pro already own strong contractor billing and lead relationships.',
            ],
            comparables: [
                { name: 'DoorDash', valuation: '~$80B', relevance: 'Benchmark for high-frequency local physical logistics and route-density network effects.' },
                { name: 'ServiceTitan', valuation: '~$10B', relevance: 'Proves massive vertical willingness-to-pay among home-service trade contractors.' },
                { name: 'Angi', valuation: '~$1B', relevance: 'Cautionary floor showing why broken lead-gen without scope capture caps valuation.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Dense Multi-Metro Cleaning, Paint & Handyman Wedge',
                    revenueTarget: '$40M to $150M net revenue',
                    catalyst: 'Sub-8% scope variance proves zero-visit instant booking across top 15 U.S. metros.',
                },
                '2035-01-01': {
                    regime: 'National Multi-Trade Scope-to-Book Standard',
                    revenueTarget: '$300M to $1.2B net revenue',
                    catalyst: 'Auto-bidding across HVAC, plumbing, electrical, and exterior trades drives category liquidity.',
                },
                '2040-01-01': {
                    regime: 'Global Home Maintenance & Robotics Dispatch Layer',
                    revenueTarget: '$1.5B to $5B+ net revenue',
                    catalyst: 'Compiled JobObjects dispatch both human trade crews and early home-maintenance robots.',
                },
            },
        },
    },

    agentable: {
        forecast: buildForecast('agentable', {
            '2030-01-01': [88, 62, 28, 5.0, 0.25, 0],
            '2035-01-01': [94, 76, 52, 19, 3.2, 0.15],
            '2040-01-01': [96, 82, 62, 28, 6.0, 0.4],
        }),
        aiRationale:
            'Agentable owns the fastest near-term software wedge in the library: enterprises pay $15 to $40 per escalated UI support ticket and lose checkout conversions when both humans and computer-use agents stall in brittle interfaces. It carries the highest 2030 unicorn odds (28%), though long-term $100B+ odds are tempered by the risk that browsers or frontier vision-action models absorb basic UI legibility.',
        analysis: {
            archetype: 'Agentic Web & UI Infrastructure',
            tamAnchor: '$200B+ enterprise support deflection, e-commerce checkout, and agent action-routing surface',
            revenueModel: 'B2B developer CI/telemetry SaaS + deflection and verified-action metered usage pricing',
            valuationMultiple: '10x to 18x ARR (developer infrastructure + network telemetry)',
            agiSensitivity: 'Mixed',
            agiSensitivityNote:
                'Strong near-term tailwind because screenshot-scraping agents are slow and expensive; medium-term Lab-Absorption risk unless Agentable locks in signed changefeeds, enterprise CI validation, and deterministic commerce permissions.',
            keyCatalysts: [
                'Agent Sitemaps and signed UI Changefeeds become standard CI build artifacts alongside OpenAPI and MCP schemas.',
                'Enterprises adopt Agentable to cut 10%+ of escalated support tickets while lifting agent-mediated checkout conversion.',
                'Telemetry over billions of real-world UI failures builds a cross-web reliability graph no single browser owns.',
            ],
            ceilingConstraints: [
                'Native browser protocols (Chrome, Safari) and frontier computer-use labs may commoditize basic element discovery.',
                'Open standards like MCP or WebMCP could capture protocol mindshare while squeezing commercial take rates.',
                'Enterprise SaaS vendors can build direct private APIs for high-value actions instead of exposing UI maps.',
            ],
            comparables: [
                { name: 'Cloudflare', valuation: '~$50B', relevance: 'Upper benchmark for an independent web-edge infrastructure layer sitting in front of sites.' },
                { name: 'Datadog', valuation: '~$45B', relevance: 'Comparable for CI-embedded developer telemetry and live production observability.' },
                { name: 'Twilio', valuation: '~$18B', relevance: 'Shows scale and eventual margin pressure for metered developer API rails.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Enterprise Support Deflection & Agent Checkout Wedge',
                    revenueTarget: '$60M to $200M ARR',
                    catalyst: 'Major SaaS and e-commerce sites ship verified task maps to cut agent token cost 10x.',
                },
                '2035-01-01': {
                    regime: 'Default Action-Verification Layer of the Agentic Web',
                    revenueTarget: '$400M to $1.4B ARR',
                    catalyst: 'Signed UI changefeeds and permission receipts power mainstream consumer and enterprise agents.',
                },
                '2040-01-01': {
                    regime: 'Universal Software-to-Agent Execution Rail',
                    revenueTarget: '$1.5B to $5B+ ARR',
                    catalyst: 'Mandatory compliance, analytics, and execution routing across human-and-agent interfaces.',
                },
            },
        },
    },

    commonground: {
        forecast: buildForecast('commonground', {
            '2030-01-01': [78, 44, 14, 2.0, 0.1, 0],
            '2035-01-01': [92, 74, 46, 16, 2.6, 0.12],
            '2040-01-01': [96, 86, 68, 35, 8.0, 0.5],
        }),
        aiRationale:
            'Global legal services exceed $800B annually, and agent-to-agent commerce is poised to generate millions of high-frequency commercial micro-disputes that human courts cannot process. Legal trust and enforceability keep 2030 unicorn odds measured (14%), but once CommonGround becomes a standard arbitration clause backed by a proprietary fairness and precedent graph, its 2040 multi-decacorn potential is exceptional.',
        analysis: {
            archetype: 'Neutral Dispute & Coordination Clearinghouse',
            tamAnchor: '$800B+/yr global legal services + programmatic agentic-commerce arbitration',
            revenueModel: 'Per-dispute clearing fees (bps of value in dispute) + B2B contract-clause SaaS + API settlement fees',
            valuationMultiple: '12x to 20x net revenue (network-effect trust rail + precedent data moat)',
            agiSensitivity: 'Physical & Trust Shield',
            agiSensitivityNote:
                'As AI drives adversarial legal filing costs toward zero, courts drown in volume and neutral, mathematically auditable preference-aggregation clearinghouses capture soaring scarcity rents.',
            keyCatalysts: [
                'Startups, marketplaces, and fintechs embed CommonGround as the default pre-litigation arbitration clause in B2B contracts.',
                'Agentic commerce protocols require sub-second, cryptographically auditable dispute clearing for automated payouts.',
                'Accumulated precedent and party-satisfaction outcomes create a compounding fairness dataset rivals cannot replicate.',
            ],
            ceilingConstraints: [
                'Legal enforceability under the FAA and international arbitration treaties requires meticulous procedural legitimacy.',
                'High-stakes parties in divorce or M&A initially resist delegating binding authority to software without human review.',
                'Payment networks (Stripe, Visa) may build walled-garden dispute rails for commerce, fragmenting volume.',
            ],
            comparables: [
                { name: 'Stripe', valuation: '~$90B', relevance: 'Benchmark for programmable trust and clearing rails embedded by default into online commerce.' },
                { name: 'Verisk Analytics', valuation: '~$40B', relevance: 'Shows high-multiple durability of industry-standard actuarial and risk-precedent datasets.' },
                { name: 'DocuSign', valuation: '~$16B', relevance: 'Floor comp for becoming the standardized digital workflow layer of commercial contracts.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Founder Splits, SMB Vendor & Marketplace Mediation',
                    revenueTarget: '$25M to $100M net revenue',
                    catalyst: 'Advisory fairness recommendations achieve high mutual-acceptance rates and faster close times.',
                },
                '2035-01-01': {
                    regime: 'Standardized B2B & Agentic Commerce Arbitration Rail',
                    revenueTarget: '$300M to $1.1B net revenue',
                    catalyst: 'Binding clauses embedded across SaaS, logistics, and autonomous agent settlement networks.',
                },
                '2040-01-01': {
                    regime: 'Global Computational Justice & Coordination Utility',
                    revenueTarget: '$1.8B to $7B+ net revenue',
                    catalyst: 'Default resolution rail for commercial, cross-border, and machine-mediated contract enforcement.',
                },
            },
        },
    },

    murmuration: {
        forecast: buildForecast('murmuration', {
            '2030-01-01': [88, 60, 26, 4.5, 0.2, 0],
            '2035-01-01': [94, 76, 50, 17, 2.8, 0.12],
            '2040-01-01': [96, 82, 62, 27, 5.5, 0.35],
        }),
        aiRationale:
            'Murmuration replaces $500k to $2M static consulting retainers with parallel, guardrail-enforced agent swarms priced directly on verified margin and revenue uplift. Because ROI is measurable in 30 days across B2B outbound, pricing, and supply-chain procurement, 2030 unicorn odds are strong (26%), while long-run $100B+ upside hinges on its cross-company Playbook Graph outlasting native frontier-lab orchestration.',
        analysis: {
            archetype: 'Outcome-Priced Autonomous Strategy Engine',
            tamAnchor: '$350B+ global management consulting, RevOps, and enterprise growth experimentation spend',
            revenueModel: 'Usage-tiered platform SaaS ($1.5k to $5k+/mo) + verified contribution-margin uplift share + metered compute',
            valuationMultiple: '10x to 16x net revenue (outcome-aligned AI software + telemetry graph)',
            agiSensitivity: 'Mixed',
            agiSensitivityNote:
                'Cheaper inference expands parallel experiment volume via Jevons elasticity, but frontier labs and ERP suites compete to own enterprise agents; durable value lives in counterfactual replay harnesses and cross-company telemetry.',
            keyCatalysts: [
                'Outcome-linked pricing removes upfront consulting friction and converts CFOs with verifiable P&L attribution.',
                'Opt-in cross-company Murmuration Graph compounds verified winning prompts, pricing tests, and supplier playbooks.',
                'Expansion from startup GTM swarms into enterprise procurement, freight negotiation, and gross-margin optimization.',
            ],
            ceilingConstraints: [
                'Frontier AI labs (OpenAI, Anthropic, Google) will ship native enterprise multi-agent experimentation suites.',
                'Clean causal attribution of revenue uplift is contested in messy enterprise environments, creating billing friction.',
                'Enterprise CFOs enforce strict brand and spend guardrails, slowing autonomous execution privileges.',
            ],
            comparables: [
                { name: 'Accenture', valuation: '~$200B', relevance: 'Illustrates the massive global enterprise strategy and implementation spend being compressed.' },
                { name: 'HubSpot', valuation: '~$30B', relevance: 'Benchmark for SMB-to-midmarket revenue and GTM operating platform scale.' },
                { name: 'Palantir', valuation: '~$150B+', relevance: 'Upper comp for high-trust operational decision engines embedded into enterprise P&Ls.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'High-Velocity Startup & Mid-Market Growth Swarms',
                    revenueTarget: '$50M to $180M ARR',
                    catalyst: 'Outbound, onboarding, and pricing swarms deliver documented 15%+ conversion lifts with zero guardrail breaches.',
                },
                '2035-01-01': {
                    regime: 'Enterprise P&L Optimization & Playbook Network',
                    revenueTarget: '$350M to $1.2B ARR',
                    catalyst: 'Cross-company benchmark graph and ERP-connected margin swarms displace legacy strategy retainers.',
                },
                '2040-01-01': {
                    regime: 'Autonomous Corporate Execution Layer',
                    revenueTarget: '$1.5B to $5B+ ARR',
                    catalyst: 'Continuous counterfactual simulation and execution runs core commercial loops across global enterprises.',
                },
            },
        },
    },

    ownyourreplacement: {
        forecast: buildForecast('ownyourreplacement', {
            '2030-01-01': [80, 52, 22, 3.8, 0.15, 0],
            '2035-01-01': [91, 74, 48, 17, 2.8, 0.12],
            '2040-01-01': [95, 82, 62, 28, 5.8, 0.35],
        }),
        aiRationale:
            'As public web data exhausts, frontier labs and humanoid robotics companies face an acute bottleneck in rare, long-horizon human workflow traces across CAD, trades, and complex operations. Taking a 30% marketplace cut on continuous dataset subscriptions creates rapid 2030 scale (22% unicorn odds), with massive 2040 upside if worker revenue-sharing tokens clear securities regulation and become the standard robotics-data exchange.',
        analysis: {
            archetype: 'Human Workflow Data & Royalty Exchange',
            tamAnchor: '$25B+ frontier AI post-training & robotics data market, scaling to $150B+ in embodied automation',
            revenueModel: '30% marketplace take rate on enterprise/lab category data subscriptions + continuous royalty clearing',
            valuationMultiple: '10x to 16x net revenue (two-sided data marketplace + high-switching-cost supply)',
            agiSensitivity: 'Tailwind',
            agiSensitivityNote:
                'Every jump in model and robot capability raises the premium on rare edge-case human demonstrations; the main counterforce is synthetic sim2real self-play reducing human trace needs in narrow digital tasks.',
            keyCatalysts: [
                'Robotics and industrial AI buyers bid aggressively for narrated physical-trade and CAD edge-case interaction traces.',
                'Compliant revenue-share payout rails turn reluctant skilled workers and trade employers into opt-in data suppliers.',
                'Real-time scarcity pricing engine outperforms static hourly labeling vendors on data signal per dollar.',
            ],
            ceilingConstraints: [
                'Securities and labor-law complexity around revenue-sharing tokens can delay U.S. enterprise opt-in programs.',
                'Synthetic data generation and sim2real RL reduce marginal demand for human demonstrations once domains mature.',
                'Scale AI, Surge AI, and Mercor already control deep procurement relationships with frontier AI labs.',
            ],
            comparables: [
                { name: 'Scale AI', valuation: '~$14B to $25B', relevance: 'Direct comp proving multi-decacorn demand for frontier training and evaluation data.' },
                { name: 'Surge AI', valuation: '~$15B+', relevance: 'Demonstrates high-margin revenue velocity from specialized expert data supply.' },
                { name: 'Mercor', valuation: '~$2B to $10B', relevance: 'Shows rapid scaling of AI-vetted expert contributor networks.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Specialized CAD, Code & Physical-Trade Trace Marketplace',
                    revenueTarget: '$45M to $160M net revenue',
                    catalyst: 'Frontier labs and robotics teams buy high-rarity narrated traces faster than hourly vendors can supply.',
                },
                '2035-01-01': {
                    regime: 'Standardized Human-to-Robot Royalty Clearinghouse',
                    revenueTarget: '$300M to $1.1B net revenue',
                    catalyst: 'Employer-worker split agreements scale across industrial maintenance, healthcare, and field trades.',
                },
                '2040-01-01': {
                    regime: 'Global Automation-Hedge & Skills-Royalty Exchange',
                    revenueTarget: '$1.5B to $5B+ net revenue',
                    catalyst: 'Continuous royalty streams for edge-case human supervision anchor post-AGI labor transition.',
                },
            },
        },
    },

    avatarlab: {
        forecast: buildForecast('avatarlab', {
            '2030-01-01': [62, 28, 6.0, 0.5, 0.02, 0],
            '2035-01-01': [82, 56, 28, 8.0, 1.2, 0.05],
            '2040-01-01': [90, 72, 48, 22, 6.0, 0.45],
        }),
        aiRationale:
            'Roughly 90% of clinical drug candidates fail due to poor preclinical translation, exposing a $250B+ annual pharma R&D bottleneck. AvatarLab exhibits a classic DeepTech convexity profile: wet-lab capex, iPSC QC, and regulatory validation hold 2030 unicorn probability to just 6%, but its library-leading moat (92) creates massive 2035 to 2040 inflection potential as organ-on-chip TwinOS testing becomes standard personalized medicine infrastructure.',
        analysis: {
            archetype: 'DeepTech Bio-Platform & Digital Twin',
            tamAnchor: '$250B+/yr global pharma R&D translation + $100B+ personalized oncology & longevity testing',
            revenueModel: 'Pharma preclinical DILI/toxicity contracts -> clinical stratification -> consumer iPSC biobanking + TwinOS testing',
            valuationMultiple: '10x to 18x revenue (platform biotech + proprietary longitudinal human-tissue dataset)',
            agiSensitivity: 'Tailwind',
            agiSensitivityNote:
                'Virtual-cell AI models are starved for causal human perturbation data; AvatarLab owns the wet-lab microfluidic organoid ground truth that turns cheap AI biology into clinically validated predictions.',
            keyCatalysts: [
                'FDA Modernization Act 2.0 adoption accelerates pharma replacement of animal toxicity screens with liver-gut organoids.',
                'Automated microfluidic robotics slash per-patient iPSC reprogramming and chip-assay cost by 10x+.',
                'Paired multi-omic organoid readouts and human clinical outcomes build an irreproducible TwinOS foundation dataset.',
            ],
            ceilingConstraints: [
                'High wet-lab CapEx, biological batch variability, and multi-year clinical validation cycles depress near-term ROI.',
                'Multi-organ systemic immune and neural interactions remain biologically hard to model faithfully on chips.',
                'Reimbursement from insurers and health systems lags technical efficacy by 5 to 10 years.',
            ],
            comparables: [
                { name: 'Illumina', valuation: '~$22B', relevance: 'Benchmark for foundational life-sciences hardware and recurring biological consumables.' },
                { name: 'Tempus AI', valuation: '~$10B', relevance: 'Direct comp for AI-paired clinical multi-omic datasets powering oncology therapy selection.' },
                { name: 'Recursion', valuation: '~$3B', relevance: 'Illustrates valuation drag when AI wet-lab platforms await definitive human clinical endpoints.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Pharma Preclinical DILI Wedge & Early Cell Biobanking',
                    revenueTarget: '$15M to $60M revenue',
                    catalyst: 'Liver-gut organoid toxicity benchmarks win repeat top-20 pharma contracts and luxury biobanking.',
                },
                '2035-01-01': {
                    regime: 'Clinical Trial Stratification & Oncology Avatar Testing',
                    revenueTarget: '$150M to $600M revenue',
                    catalyst: 'FDA accepts patient-derived organoid avatars to de-risk Phase 2 oncology and toxicity cohorts.',
                },
                '2040-01-01': {
                    regime: 'Mainstream Personalized Biology & TwinOS Infrastructure',
                    revenueTarget: '$1B to $5B+ revenue',
                    catalyst: 'Automated cell banking and personal organoid screening scale into standard preventive and longevity care.',
                },
            },
        },
    },

    thoughtline: {
        forecast: buildForecast('thoughtline', {
            '2030-01-01': [60, 26, 5.5, 0.5, 0.02, 0],
            '2035-01-01': [80, 52, 26, 8.5, 1.5, 0.08],
            '2040-01-01': [88, 68, 46, 22, 6.5, 0.65],
        }),
        aiRationale:
            'Thoughtline pairs a software-first inner-voice AI with a long-horizon bet on silent-speech and neural-intent interfaces, giving it the steepest late-decade convexity in the library. Hardware iteration, clinical validation, and privacy trust constrain 2030 unicorn odds to 5.5%, yet if thought-speed communication emerges as a post-smartphone interface by 2040, Thoughtline holds one of the portfolio highest $100B to $1T right tails.',
        analysis: {
            archetype: 'Frontier Consumer Neurotech & Personal AI',
            tamAnchor: '$200B+ personal computing wearables, behavioral health, and human-AI bandwidth interface',
            revenueModel: 'Privacy-first inner-voice AI subscription -> clinical neuro-rehab -> consumer silent-speech wearable ecosystem',
            valuationMultiple: '8x to 16x revenue (integrated hardware + high-retention personal OS)',
            agiSensitivity: 'Tailwind',
            agiSensitivityNote:
                'When intelligence is abundant, input-output bandwidth between human intent and personal AI becomes the prime consumer bottleneck; extreme technical difficulty (92) is the gating filter.',
            keyCatalysts: [
                'Software-first inner-voice coaching builds deep longitudinal cognitive models before custom hardware ships.',
                'Non-invasive EMG/EEG or acoustic silent-speech wearables cross conversational accuracy and comfort thresholds.',
                'Clinical validation for locked-in speech restoration and depression-spiral disruption qualifies for FDA reimbursement.',
            ],
            ceilingConstraints: [
                'Non-invasive neural decoding faces hard signal-to-noise physics limits; invasive BCIs face massive adoption friction.',
                'Consumer privacy fears around cognitive data create extreme trust and regulatory barriers.',
                'Apple, Meta, and Neuralink wield multi-billion hardware R&D budgets targeting the same neural-interface layer.',
            ],
            comparables: [
                { name: 'Neuralink', valuation: '~$8B to $9B', relevance: 'Private benchmark for frontier clinical BCI valuation prior to consumer mass market.' },
                { name: 'Oura', valuation: '~$5B', relevance: 'Proves continuous biometric wearable + subscription can reach multi-billion scale.' },
                { name: 'Meta Reality Labs / Wearables', valuation: '$100B+ ceiling', relevance: 'Shows platform-level value if a new personal human-AI interface achieves daily wear.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Inner-Voice AI Software & Clinical Silent-Speech Pilots',
                    revenueTarget: '$15M to $55M revenue',
                    catalyst: 'Voice/wearable cognitive coaching retains prosumers while clinical assistive trials validate decoding.',
                },
                '2035-01-01': {
                    regime: 'Early Consumer Neural-Intent Wearable & Clinical Scale',
                    revenueTarget: '$150M to $650M revenue',
                    catalyst: 'Discreet non-invasive intent routing enables silent AI communication in public settings.',
                },
                '2040-01-01': {
                    regime: 'Ambient Thought-Speed Personal Computing Layer',
                    revenueTarget: '$1.2B to $6B+ revenue',
                    catalyst: 'Low-latency cognitive interface becomes a mainstream personal AI input channel.',
                },
            },
        },
    },

    biomex: {
        forecast: buildForecast('biomex', {
            '2030-01-01': [64, 30, 7.0, 0.6, 0.02, 0],
            '2035-01-01': [80, 54, 28, 9.0, 1.2, 0.04],
            '2040-01-01': [86, 66, 42, 18, 4.0, 0.2],
        }),
        aiRationale:
            'BiomeX starts in an already FDA-validated wedge (recurrent C. difficile, where approved microbiome transfer cut recurrence from 39.8% to 12.4%) and compounds donor-outcome data toward defined synthetic consortia in oncology immunotherapy and autoimmune disease. Clinical trial duration and engraftment risk keep 2030 unicorn probability at 7%, with classic biotech step-function upside in 2035 to 2040 upon Phase 2/3 readouts.',
        analysis: {
            archetype: 'Precision Therapeutics & Biobank Platform',
            tamAnchor: '$100B+ addressable oncology potentiation, recurrent CDI, autoimmune, and metabolic therapeutics',
            revenueModel: 'Premium donor-matched clinical wedge -> defined engineered microbial drugs, pharma milestones & royalties',
            valuationMultiple: '6x to 12x peak risk-adjusted drug sales (specialty biotech platform)',
            agiSensitivity: 'Tailwind',
            agiSensitivityNote:
                'AI metagenomics and metabolic modeling speed up isolating active microbial consortia from elite donors, while FDA clinical trials and GMP manufacturing form an entrenched liability fortress.',
            keyCatalysts: [
                'Human anti-PD-1 melanoma responder trials (6 of 15 refractory patients responding) replicate in larger Phase 2 cohorts.',
                'Transition from donor-derived material to reproducible, patentable synthetic microbial consortia solves supply and IP limits.',
                'Platform expansion into IBD, metabolic health, and neuro-inflammatory endpoints drives multi-asset pharma licensing.',
            ],
            ceilingConstraints: [
                'High historical failure rate of early microbiome biotechs (Seres, Finch) on durability of strain engraftment.',
                'Multi-year Phase 1 to 3 FDA timelines and GMP live-biotherapeutic manufacturing require hundreds of millions in CapEx.',
                'Donor-derived early formulations have thinner patent moats until defined engineered strains succeed clinically.',
            ],
            comparables: [
                { name: 'Alnylam', valuation: '~$35B', relevance: 'Benchmark for a novel biological modality maturing into a multi-drug commercial platform.' },
                { name: 'Vertex', valuation: '~$110B', relevance: 'Upper ceiling for high-margin precision specialty therapeutics.' },
                { name: 'Seres Therapeutics', valuation: '<$0.5B', relevance: 'Cautionary floor demonstrating commercial fragility if confined solely to recurrent CDI.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Elite Donor Biobank & Phase 1/2 Oncology Proof-of-Concept',
                    revenueTarget: '$15M to $65M revenue / pharma upfronts',
                    catalyst: 'Precision donor matching improves real-world clinical response rates and secures major pharma partnership.',
                },
                '2035-01-01': {
                    regime: 'First Approved Defined Engineered Consortia',
                    revenueTarget: '$200M to $750M revenue / milestones',
                    catalyst: 'FDA approval in oncology immunotherapy potentiation or IBD validates repeatable synthetic platform.',
                },
                '2040-01-01': {
                    regime: 'Multi-Indication Precision Microbiome Pharma Leader',
                    revenueTarget: '$1B to $4B+ net drug revenue',
                    catalyst: 'Multiple commercial synthetic microbial medicines across oncology, immunology, and longevity.',
                },
            },
        },
    },

    waypoint: {
        forecast: buildForecast('waypoint', {
            '2030-01-01': [72, 38, 11, 1.5, 0.05, 0],
            '2035-01-01': [88, 66, 38, 12, 1.6, 0.05],
            '2040-01-01': [94, 80, 58, 25, 4.5, 0.2],
        }),
        aiRationale:
            'Developing-world water infrastructure alone spends $164.6B per year at roughly 72% budget execution alongside a $135B annual funding gap, with comparable gaps in rural microgrids and irrigation. Waypoint has one of the strongest moats in the library (91) by unifying engineering designs, field execution, and outcome-verified blended finance, shifting from slow institutional pilots in 2030 (11% unicorn odds) to a multi-decacorn capital-routing platform by 2040.',
        analysis: {
            archetype: 'Blended-Finance & Field-Execution OS',
            tamAnchor: '$165B/yr developing water spend + $500B+/yr distributed climate, energy, and sanitation infrastructure',
            revenueModel: '1% to 2% blended-finance origination/structuring fees + field execution SaaS + verified-outcome clearing fees',
            valuationMultiple: '8x to 14x net revenue (infrastructure fintech + execution data platform)',
            agiSensitivity: 'Physical & Trust Shield',
            agiSensitivityNote:
                'Multimodal satellite, phone-photo, and IoT verification drastically cut field auditing costs, while verified project-level performance history and DFI underwriting trust cannot be copied by generic software.',
            keyCatalysts: [
                'Development finance institutions (IFC, World Bank, bilateral funds) adopt Waypoint to lift budget execution above 90%.',
                'Standardized field-verification turns fragmented $1M to $20M rural water and energy projects into securitizable debt pools.',
                'Private institutional climate and resilience capital enters once outcome verification removes narrative and fraud risk.',
            ],
            ceilingConstraints: [
                'DFI, sovereign ministry, and municipal procurement cycles take 12 to 36 months per country.',
                'Emerging-market currency risk, political instability, and local contractor reliability complicate standardized underwriting.',
                'Blended-finance take rates face philanthropic and public-sector pressure to stay lean.',
            ],
            comparables: [
                { name: 'Generate Capital', valuation: '~$10B+ platform', relevance: 'Demonstrates institutional scale in distributed sustainable infrastructure finance.' },
                { name: 'Procore', valuation: '~$10B', relevance: 'Benchmark for construction and field-execution system-of-record software.' },
                { name: 'Brookfield Renewable', valuation: '~$20B+', relevance: 'Upper asset-management benchmark for global clean infrastructure deployment.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'DFI-Backed Water & Microgrid Execution Pilots',
                    revenueTarget: '$20M to $80M net revenue',
                    catalyst: 'Verified field workflows deploy hundreds of millions across initial East Africa, India, or LatAm corridors.',
                },
                '2035-01-01': {
                    regime: 'Underwritable Distributed Infrastructure Asset Class',
                    revenueTarget: '$200M to $800M net revenue',
                    catalyst: 'Multi-billion blended-finance vehicles rely on Waypoint telemetry for outcome-linked disbursements.',
                },
                '2040-01-01': {
                    regime: 'Global Sustainable Infrastructure Operating & Finance Rail',
                    revenueTarget: '$1B to $4B+ net revenue',
                    catalyst: 'Routes tens of billions annually across water, energy, irrigation, and climate resilience projects.',
                },
            },
        },
    },

    helioterra: {
        forecast: buildForecast('helioterra', {
            '2030-01-01': [76, 44, 12, 1.5, 0.05, 0],
            '2035-01-01': [90, 70, 40, 12, 1.5, 0.04],
            '2040-01-01': [94, 82, 60, 24, 4.2, 0.15],
        }),
        aiRationale:
            'HelioTerra solves the siting conflict between 880M acres of U.S. farmland and the DOE target of 1 TW of solar capacity by 2035, starting with heat-stressed specialty crops where partial shade raises farm yields. Project-finance cycles and utility interconnection queues keep 2030 unicorn odds at 12%, but AI data-center power demand plus dual-use permitting speed drive strong 2035 to 2040 infrastructure scale.',
        analysis: {
            archetype: 'Dual-Use Energy & Ag Project Finance Platform',
            tamAnchor: '880M U.S. farmland acres; 1 TW solar buildout (~$1T+ capex) by 2035',
            revenueModel: 'Origination, engineering, underwriting & development fees + recurring asset management + power/ag data products',
            valuationMultiple: '10x to 16x EBITDA / 5x to 8x fee revenue (clean energy developer + software underwriting)',
            agiSensitivity: 'Physical & Trust Shield',
            agiSensitivityNote:
                'AI data centers create massive secular tailwinds for clean electrons while AI microclimate modeling optimizes array geometry; physical grid interconnects and county land-use approvals act as hard moats.',
            keyCatalysts: [
                'Hyperscale AI data-center power demand rewards developers who can clear rural county siting faster via continued farming.',
                'Specialty crop trials prove dual revenue plus irrigation savings, driving zero-upfront farmer demand.',
                'Standardized agrivoltaic underwriting packages open low-cost tax-equity and infrastructure debt capital.',
            ],
            ceilingConstraints: [
                'Utility grid interconnection backlogs take 3 to 6 years and directly throttle deployment velocity.',
                'Elevated racking hardware costs more per watt than flat ground-mount solar, pressuring project IRRs.',
                'Capital-intensive project developers trade at lower EBITDA multiples than pure software, capping $100B+ odds.',
            ],
            comparables: [
                { name: 'Pattern Energy', valuation: '~$10B+', relevance: 'Benchmark for scaled private renewable development and operating platforms.' },
                { name: 'Sunrun', valuation: '~$3B to $5B', relevance: 'Illustrates interest-rate sensitivity and financing complexity in distributed solar.' },
                { name: 'NextEra Energy', valuation: '~$150B', relevance: 'Absolute utility-scale clean energy ceiling.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Heat-Stressed Specialty Crop & Grazing Wedge',
                    revenueTarget: '$25M to $90M fee & operating revenue',
                    catalyst: 'First 500 MW+ of dual-use sites prove bankable crop yields and streamlined county permitting.',
                },
                '2035-01-01': {
                    regime: 'Mainstream Utility-Scale Agrivoltaic Asset Class',
                    revenueTarget: '$250M to $900M fee & operating revenue',
                    catalyst: 'Multi-GW dual-use pipeline serves AI data-center PPAs across sunbelt and Midwest corridors.',
                },
                '2040-01-01': {
                    regime: 'National Dual-Use Energy & Ag Infrastructure Platform',
                    revenueTarget: '$1B to $4B+ net fee & asset revenue',
                    catalyst: 'Manages tens of gigawatts of combined food-and-electron acreage with standardized financing rails.',
                },
            },
        },
    },

    'main-street-legacy': {
        forecast: buildForecast('main-street-legacy', {
            '2030-01-01': [84, 56, 20, 3.0, 0.1, 0],
            '2035-01-01': [94, 78, 52, 17, 2.2, 0.06],
            '2040-01-01': [97, 86, 68, 30, 5.2, 0.2],
        }),
        aiRationale:
            'Retiring Baby Boomers hold trillions in cash-flowing local trades and clinics selling at 3x to 4x EBITDA where installing a Day-1 AI voice, dispatch, and AR stack can expand EBITDA by 50% to 70% within 180 days. Combining cohort operator training, SBA/SPV equity carry, and $2,500/mo AI OS fees supports high near-term viability (20% unicorn odds by 2030) and a Constellation-Software-like compounding trajectory through 2040.',
        analysis: {
            archetype: 'AI-Native SMB Rollup & Succession HoldCo',
            tamAnchor: '$10T+ retiring Boomer SMB succession wave across HVAC, plumbing, dental, and auto repair',
            revenueModel: 'Cohort tuition + 15% to 25% SPV carried interest + $2,500/mo Trades AI OS fee + pooled vendor rebates',
            valuationMultiple: '12x to 20x consolidated EBITDA (tech-enabled serial acquirer compounder)',
            agiSensitivity: 'Physical & Trust Shield',
            agiSensitivityNote:
                'Textbook Moravec Bridge: cheap voice and back-office AI immediately widens EBITDA inside physically defensible local trades, converting cognitive deflation directly into durable real-world cash flow.',
            keyCatalysts: [
                'Preferred SBA 7(a) lenders adopt MSL post-AI DSCR scorecards, lowering equity checks per acquisition.',
                'Repeatable 180-day EBITDA uplift playbooks expand portfolio valuations from 3.2x entry to 8x+ consolidated multiples.',
                'Operator-training academy solves the #1 bottleneck in SMB rollups: trustworthy local general managers.',
            ],
            ceilingConstraints: [
                'Macro interest-rate spikes raise SBA and private-credit borrowing costs, compressing acquisition arbitrage.',
                'Heavy competition from PE-backed AI rollups (Thrive Holdings, General Catalyst) bids up clean target multiples.',
                'Physical technician recruiting, local churn, and post-close cultural integration slow hyper-scale velocity.',
            ],
            comparables: [
                { name: 'Constellation Software', valuation: '~$65B', relevance: 'Gold-standard ceiling for disciplined decentralized serial acquirers compounding free cash flow.' },
                { name: 'ServiceTitan', valuation: '~$10B', relevance: 'Software benchmark for vertical trades infrastructure without owning the underlying shops.' },
                { name: 'FirstService', valuation: '~$8B', relevance: 'Real-world benchmark for scaled North American residential and property-service rollups.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Proven Trades & Dental AI-Uplift Cohort Engine',
                    revenueTarget: '$40M to $150M consolidated EBITDA / fee equivalent',
                    catalyst: 'First 30 to 75 acquired shops verify 50%+ EBITDA expansion and scalable SBA debt syndication.',
                },
                '2035-01-01': {
                    regime: 'Multi-Vertical National Main-Street Compounder',
                    revenueTarget: '$250M to $800M consolidated EBITDA / fee equivalent',
                    catalyst: 'Hundreds of AI-operated local businesses compound free cash flow into self-funded acquisitions.',
                },
                '2040-01-01': {
                    regime: 'Constellation-Class Physical Services Holding Platform',
                    revenueTarget: '$1B to $3.5B+ consolidated EBITDA',
                    catalyst: 'Owns and equips thousands of essential local service firms augmented by AI and field robotics.',
                },
            },
        },
    },

    aura: {
        forecast: buildForecast('aura', {
            '2030-01-01': [78, 46, 16, 2.5, 0.1, 0],
            '2035-01-01': [90, 68, 42, 14, 2.2, 0.1],
            '2040-01-01': [93, 76, 54, 24, 4.8, 0.3],
        }),
        aiRationale:
            'IDC projects 43.1M annual XR and smart-glasses shipments by 2029 alongside a $156.9B AI app market by 2030, creating clear demand for spatially aware AI companions with a 25% marketplace take rate. Still, consumer display-glasses adoption timing and Big Tech bundling risk from Meta, Apple, and Google keep 2030 unicorn odds at 16%, with strong multi-decacorn upside if Aura owns the cross-OS avatar layer by 2035 to 2040.',
        analysis: {
            archetype: 'Spatial Computing SDK & Avatar Marketplace',
            tamAnchor: '43.1M/yr XR & smart-glasses shipments (2029) + $156.9B AI app ecosystem',
            revenueModel: '25% marketplace take rate on avatars, motion packs, behaviors & subscriptions + enterprise SDK runtime',
            valuationMultiple: '8x to 15x net revenue (developer platform + creator economy marketplace)',
            agiSensitivity: 'Mixed',
            agiSensitivityNote:
                'Real-time voice, vision, and 3D motion models make lifelike companions dramatically cheaper to render, yet OS gatekeepers (Meta, Apple, Google) pose high bundling and platform-tax risk.',
            keyCatalysts: [
                'Lightweight consumer AR glasses cross daily-wear inflection in 2028 to 2032, driving developer hunger for plug-in companions.',
                'Creator marketplace for verified personalities, coaching personas, and brand avatars builds Roblox-like supply lock-in.',
                'Cross-platform portability lets users keep one persistent spatial companion across phone, glasses, and car.',
            ],
            ceilingConstraints: [
                'Meta, Apple, and Google can bundle native spatial avatars directly into hardware OS layers at zero developer cost.',
                'Hardware adoption delays in consumer display AR glasses push mass-market revenue inflection out into the 2030s.',
                'Low-moat character wrappers face rapid churn without deep persistent memory and spatial-utility integrations.',
            ],
            comparables: [
                { name: 'Roblox', valuation: '~$35B to $45B', relevance: 'Upper benchmark for a thriving 3D avatar ecosystem and creator-economy take rate.' },
                { name: 'Unity', valuation: '~$10B', relevance: 'Cross-platform spatial SDK comp showing both reach and monetization friction.' },
                { name: 'Character.AI', valuation: '~$2.5B', relevance: 'Proves massive consumer engagement (70+ min/day) alongside independent monetization hurdles.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Early Smart-Glasses & Mobile AR Developer SDK',
                    revenueTarget: '$30M to $120M net revenue',
                    catalyst: 'Fitness, language, and entertainment AR apps embed Aura companions via 25% marketplace split.',
                },
                '2035-01-01': {
                    regime: 'Cross-OS Embodied Avatar & Behavior Store',
                    revenueTarget: '$250M to $1B net revenue',
                    catalyst: 'Mainstream AR glasses adoption makes portable AI companions a core consumer software category.',
                },
                '2040-01-01': {
                    regime: 'Default Interaction Layer for Spatial Software',
                    revenueTarget: '$1B to $4.5B+ net revenue',
                    catalyst: 'Powers persistent embodied agents across consumer AR, enterprise training, and physical kiosks.',
                },
            },
        },
    },

    skyhold: {
        forecast: buildForecast('skyhold', {
            '2030-01-01': [74, 40, 9.0, 1.0, 0.03, 0],
            '2035-01-01': [88, 66, 36, 10, 1.1, 0.03],
            '2040-01-01': [93, 78, 54, 20, 2.8, 0.08],
        }),
        aiRationale:
            'Skyhold buys access-penalized scenic ridgelines 35 to 55 miles from major metros before autonomous vehicles and eVTOL corridors compress commute friction and trigger 2.3x to 4.4x land repricing. Option-backed SPVs and $2,800/mo recurring club dues make the Parent Co capital-efficient, though physical construction timelines and zoning entitlements keep 2030 unicorn odds at 9% before compounding strongly in 2035 to 2040.',
        analysis: {
            archetype: 'AV-Repriced Real Assets & Resilient Enclaves',
            tamAnchor: '$200B+ metro-edge residential land arbitrage across top 30 global metros',
            revenueModel: 'Development fees + 20% project SPV promote on repriced homestead sales + $2,800/mo recurring club/microgrid dues',
            valuationMultiple: '10x to 16x recurring fee/EBITDA + SPV NAV (asset-light developer & hospitality brand)',
            agiSensitivity: 'Physical & Trust Shield',
            agiSensitivityNote:
                'Autonomous mobility and rising AGI-driven wealth directly appreciate scarce scenic, fire-hardened physical land with high-trust founder communities, making Skyhold a pure Baumol and hard-asset beneficiary.',
            keyCatalysts: [
                'Highway-speed Level 4 autonomous shuttles and personal AVs turn 60-minute ridge commutes into productive work blocks by 2030 to 2033.',
                'Wildfire-hardened microgrid standards secure surplus-lines insurance and buyer confidence in scenic Western metros.',
                'Repeatable option-and-presale SPV playbook scales across Boulder, Bay Area North, LA, Austin, and Alpine Europe.',
            ],
            ceilingConstraints: [
                'County land-use entitlements, water rights, and physical construction take 24 to 48 months per enclave.',
                'Real-estate development carries cyclical interest-rate exposure and trades at lower multiples than software.',
                'eVTOL FAA certification and vertiport noise ordinances may materialize slower than highway AVs.',
            ],
            comparables: [
                { name: 'Lennar', valuation: '~$40B', relevance: 'Upper public benchmark for scaled, asset-light land-option residential development.' },
                { name: 'Howard Hughes Holdings', valuation: '~$4B', relevance: 'Master-planned community developer benchmark with compounding land appreciation.' },
                { name: 'Soho House', valuation: '~$1.5B', relevance: 'Floor comp illustrating high brand equity alongside physical hospitality margin constraints.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'First 3 to 5 Flagship Metro-Edge Homestead Enclaves',
                    revenueTarget: '$25M to $90M Parent Co fee, promote & club revenue',
                    catalyst: 'Pre-sold Boulder, Marin, and Malibu-ridge enclaves prove buyer demand prior to AV ubiquity.',
                },
                '2035-01-01': {
                    regime: 'Mainstream Autonomous-Commute Land Repricing Wave',
                    revenueTarget: '$200M to $700M fee, promote & recurring dues',
                    catalyst: 'Point-to-point AV adoption drives 2x to 3x lot repricing across 15+ metro-edge Skyhold sites.',
                },
                '2040-01-01': {
                    regime: 'Global Network of Resilient AV & eVTOL Communities',
                    revenueTarget: '$800M to $2.5B+ recurring dues & development fees',
                    catalyst: 'Integrated eVTOL pads, microgrids, and federated club reciprocity across 50+ scenic nodes.',
                },
            },
        },
    },

    proxypilot: {
        forecast: buildForecast('proxypilot', {
            '2030-01-01': [80, 48, 16, 2.2, 0.08, 0],
            '2035-01-01': [91, 72, 44, 13, 1.5, 0.04],
            '2040-01-01': [95, 80, 58, 22, 3.2, 0.1],
        }),
        aiRationale:
            'Broadridge pass-through voting already spans 600+ funds and $8T in assets, leaving the consumer and creator-delegation interface wide open. ProxyPilot can reach $100M+ quickly via viral activist delegation loops, with 44% unicorn odds by 2035 as embedded brokerage integrations scale, though modest direct ARPU per retail voter caps $100B+ outcomes unless expanded into broader capital-coordination fintech.',
        analysis: {
            archetype: 'Programmable Governance & Creator Delegation Rail',
            tamAnchor: '$8T+ pass-through eligible ETFs/funds + $3.5T retail shareholder voting gap',
            revenueModel: 'Marketplace take rate on paid delegate channels & governance communities + B2B brokerage/asset-manager SaaS',
            valuationMultiple: '10x to 15x net revenue (fintech governance rail + high-retention creator network)',
            agiSensitivity: 'Physical & Trust Shield',
            agiSensitivityNote:
                'LLMs make parsing complex proxy statements trivial, shifting scarce economic value to trusted human delegate graphs, verified share-custody connections, and fiduciary audit trails.',
            keyCatalysts: [
                'High-profile activist campaigns by respected operators on X trigger viral one-click retail vote delegation.',
                'Major retail brokerages (Robinhood, Fidelity, Schwab) embed ProxyPilot voting policies to boost engagement.',
                'Institutional asset managers license ProxyPilot to replace legacy ISS and Glass Lewis PDF voting templates.',
            ],
            ceilingConstraints: [
                'Retail investors rarely pay high recurring fees solely for proxy voting unless paired with community or portfolio value.',
                'Custodian API bottlenecks (Broadridge, Apex, DTCC) and SEC proxy-solicitation rules create regulatory overhead.',
                'Brokerages and index giants (BlackRock, Vanguard) may build adequate in-house voting-choice menus.',
            ],
            comparables: [
                { name: 'Broadridge', valuation: '~$25B', relevance: 'Upper incumbent benchmark owning core proxy plumbing and shareholder communications.' },
                { name: 'ISS', valuation: '~$2.3B', relevance: 'Direct acquisition benchmark for legacy institutional proxy advisory.' },
                { name: 'Substack', valuation: '~$1B', relevance: 'Creator subscription and paid-network distribution benchmark.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Viral Creator Delegation & Paid Governance Channels',
                    revenueTarget: '$25M to $100M net revenue',
                    catalyst: 'High-signal operator mandates mobilize tens of billions in retail votes across major proxy fights.',
                },
                '2035-01-01': {
                    regime: 'Embedded Brokerage & Pass-Through Policy Layer',
                    revenueTarget: '$200M to $750M net revenue',
                    catalyst: 'Default programmable voting layer across retail brokerages, 401(k)s, and ETF Voting Choice programs.',
                },
                '2040-01-01': {
                    regime: 'Global Shareholder & Institutional Mandate OS',
                    revenueTarget: '$800M to $2.5B+ net revenue',
                    catalyst: 'AI pods and trusted human delegates continuously steer trillions in public-equity governance.',
                },
            },
        },
    },

    whistleworks: {
        forecast: buildForecast('whistleworks', {
            '2030-01-01': [78, 46, 15, 2.0, 0.06, 0],
            '2035-01-01': [91, 72, 44, 13, 1.6, 0.05],
            '2040-01-01': [95, 82, 60, 24, 3.5, 0.12],
        }),
        aiRationale:
            'U.S. government and healthcare fraud exceeds $300B annually, and statutory whistleblower programs pay 15% to 30% of recoveries, giving WhistleWorks a counter-cyclical, high-margin monetization rail. Settlement timelines of 2 to 4 years keep 2030 unicorn odds at 15%, but converting closed legal cases into a proprietary systemic fraud-detection SaaS drives a strong 2035 to 2040 compounding curve.',
        analysis: {
            archetype: 'Recovery-Aligned Legal Funnel & Fraud Intelligence',
            tamAnchor: '$300B+/yr U.S. public-sector & healthcare fraud + $50B+ global fraud analytics software',
            revenueModel: 'Compliant case-assembly & litigation-finance recovery share + B2G/enterprise fraud-detection SaaS',
            valuationMultiple: '10x to 15x SaaS ARR + discounted recovery pipeline value',
            agiSensitivity: 'Physical & Trust Shield',
            agiSensitivityNote:
                'As AI makes synthetic billing rings and shell-company fraud dramatically easier to launch, protected human insider intake paired with real closed-case fraud graphs becomes differentially defensive.',
            keyCatalysts: [
                'DOJ, SEC, IRS, and state attorneys general expand whistleblower bounty programs to combat AI-enabled fraud.',
                'Protected cryptographic intake and statute-aware case assembly turn messy insider tips into high-merit qui tam filings.',
                'Closed-case typology data powers proactive anomaly-detection SaaS sold to Medicare, insurers, and state agencies.',
            ],
            ceilingConstraints: [
                'Legal bar fee-splitting restrictions require careful separation between software/analytics services and law-firm contingency fees.',
                'False Claims Act and SEC settlements often take 3 to 6 years from intake to cash payout, straining early working capital.',
                'Extreme whistleblower security stakes mean a single operational privacy breach would damage brand trust permanently.',
            ],
            comparables: [
                { name: 'FICO', valuation: '~$45B', relevance: 'Upper benchmark for entrenched, proprietary scoring and fraud-detection analytics.' },
                { name: 'Burford Capital', valuation: '~$3B', relevance: 'Direct benchmark for commercial litigation finance and asymmetric recovery economics.' },
                { name: 'Axon', valuation: '~$45B', relevance: 'Shows public-sector software compounding once embedded into government enforcement workflows.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Protected Qui Tam Intake & Law-Firm Routing Network',
                    revenueTarget: '$25M to $95M revenue / accrued recovery value',
                    catalyst: 'First wave of high-merit healthcare and procurement fraud settlements validate unit economics.',
                },
                '2035-01-01': {
                    regime: 'Dual Engine: Recovery Pipeline + B2G Fraud Detection SaaS',
                    revenueTarget: '$200M to $750M combined revenue',
                    catalyst: 'State agencies and health payers subscribe to detection models trained on verified closed cases.',
                },
                '2040-01-01': {
                    regime: 'Global Institutional Integrity & Anti-Corruption OS',
                    revenueTarget: '$900M to $3B+ combined revenue',
                    catalyst: 'Standard anti-fraud telemetry layer across public procurement, healthcare, and corporate compliance.',
                },
            },
        },
    },

    proofrun: {
        forecast: buildForecast('proofrun', {
            '2030-01-01': [84, 54, 19, 2.5, 0.08, 0],
            '2035-01-01': [92, 74, 44, 13, 1.4, 0.04],
            '2040-01-01': [95, 80, 56, 20, 2.8, 0.08],
        }),
        aiRationale:
            'Generative AI has collapsed the signal value of resumes, degrees, and generic take-homes across the $200B+ recruiting market. ProofRun turns real company backlog items into paid, verifiable mini-missions that compound into a portable human-plus-AI performance ledger, yielding strong 2030 to 2035 momentum (44% unicorn odds by 2035) while ATS and LinkedIn competition caps $100B+ probability.',
        analysis: {
            archetype: 'Proof-of-Work Hiring & Credential Ledger',
            tamAnchor: '$200B+ global recruiting, technical assessment, and contingent-talent spend',
            revenueModel: 'Per-mission & per-hire placement fees + enterprise recruiting SaaS + mentor critique marketplace',
            valuationMultiple: '8x to 14x net revenue (hiring marketplace + portable credential network)',
            agiSensitivity: 'Tailwind',
            agiSensitivityNote:
                'AI resume spam creates severe adverse selection in hiring, directly raising demand for verified live-sandbox execution proof; long-term ceiling depends on expanding beyond junior engineering roles.',
            keyCatalysts: [
                'Startups and scale-ups replace resume screening with real 48-hour sandboxed backlog missions across growth, engineering, and ops.',
                'Candidates carry portable, timestamped ProofRun performance cards across jobs, creating a compounding two-sided network.',
                'Enterprise hiring budgets shift from 20% recruiting-agency fees toward outcome-verified ProofRun placements.',
            ],
            ceilingConstraints: [
                'Enterprise legal, IP ownership, and labor-classification rules around candidate work samples require tight boilerplate.',
                'Senior executives and passive candidates often resist unpaid or low-paid work trials before serious courtship.',
                'LinkedIn, Greenhouse, Ashby, and Mercor own entrenched hiring pipelines and can bundle work-sample modules.',
            ],
            comparables: [
                { name: 'Deel', valuation: '~$12B', relevance: 'Benchmark for global modern hiring and workforce infrastructure scaling rapidly.' },
                { name: 'Mercor', valuation: '~$2B to $10B', relevance: 'Demonstrates strong enterprise demand for AI-evaluated technical talent matching.' },
                { name: 'Ashby / HackerRank', valuation: '~$0.5B to $2B', relevance: 'Floor benchmarks for recruiting workflow and assessment software.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Tech Startup & AI-Native Growth/Eng Mission Wedge',
                    revenueTarget: '$35M to $130M net revenue',
                    catalyst: 'High-growth startups prove 3x faster time-to-hire and stronger 12-month retention via real backlog missions.',
                },
                '2035-01-01': {
                    regime: 'Cross-Functional Verified Performance Graph',
                    revenueTarget: '$220M to $800M net revenue',
                    catalyst: 'Portable ProofRun track records become a mainstream alternative to university degrees and static resumes.',
                },
                '2040-01-01': {
                    regime: 'Global Human+AI Labor Verification & Matching Layer',
                    revenueTarget: '$800M to $2.5B+ net revenue',
                    catalyst: 'Canonical system of record verifying real-world human-plus-agent execution across knowledge industries.',
                },
            },
        },
    },

    'easy-exit': {
        forecast: buildForecast('easy-exit', {
            '2030-01-01': [82, 50, 15, 1.8, 0.05, 0],
            '2035-01-01': [92, 72, 42, 11, 1.2, 0.03],
            '2040-01-01': [95, 80, 56, 18, 2.4, 0.06],
        }),
        aiRationale:
            'As autonomous purchasing agents scale across a $650B+ recurring subscription economy, machine-verifiable cancellation and permission revocation become mandatory infrastructure. Because the core standard must remain open-source to achieve universal adoption, Easy Exit exhibits a high $100M+ floor (72% by 2035) and clear $1B+ path via enterprise compliance and execution rails, while open-core neutrality and card-network bundling cap $100B+ outcomes.',
        analysis: {
            archetype: 'Open-Core Agentic Commerce Trust Rail',
            tamAnchor: '$650B+ global subscription economy transitioning into $1T+ agentic standing permissions',
            revenueModel: 'Free open-source revocation standard + paid enterprise compliance SaaS, verification API & merchant trust certification',
            valuationMultiple: '10x to 15x ARR (open-core fintech compliance & developer API)',
            agiSensitivity: 'Tailwind',
            agiSensitivityNote:
                'Autonomous agents amplify both merchant retention dark patterns and consumer demand for programmable revocation; open-source credibility prevents lab lock-in but limits monopoly take rates.',
            keyCatalysts: [
                'FTC/EU click-to-cancel enforcement makes machine-verifiable revocation logs an urgent enterprise legal shield.',
                'Leading AI shopping agents and digital wallets adopt Easy Exit badges as a trust filter before storing payment credentials.',
                'Expansion from consumer subscriptions into B2B SaaS seat revocation and autonomous agent spending-permission rails.',
            ],
            ceilingConstraints: [
                'Open-source protocol requirement prevents taxing core cancellation calls, forcing value capture into enterprise tooling.',
                'Visa, Mastercard, Apple Pay, and Stripe could ship native tokenization-revocation rails that cover 80% of the use case.',
                'Incumbent subscription merchants with dark-pattern retention margins actively resist voluntary adoption until forced.',
            ],
            comparables: [
                { name: 'Plaid', valuation: '~$13B', relevance: 'Upper benchmark for an independent financial-permission API layer connecting consumers and institutions.' },
                { name: 'HashiCorp', valuation: '~$6.4B', relevance: 'Direct comp for monetizing an enterprise control plane atop a ubiquitous open-source standard.' },
                { name: 'Rocket Money', valuation: '~$1.3B', relevance: 'Floor comp for consumer-side subscription cancellation utility.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Open Standard Adoption & Merchant Compliance Wedge',
                    revenueTarget: '$25M to $90M ARR',
                    catalyst: 'Regulatory enforcement and early agent wallets drive broad merchant adoption of Easy Exit schemas.',
                },
                '2035-01-01': {
                    regime: 'Enterprise Permission-Revocation & Audit Network',
                    revenueTarget: '$180M to $650M ARR',
                    catalyst: 'Standard enterprise rail managing machine-verifiable standing permissions across agentic commerce.',
                },
                '2040-01-01': {
                    regime: 'Global Agent-Commerce Agency & Compliance Clearing Layer',
                    revenueTarget: '$700M to $2.2B+ ARR',
                    catalyst: 'Embedded across consumer wallets, B2B procurement agents, and international regulatory audits.',
                },
            },
        },
    },

    civicpath: {
        forecast: buildForecast('civicpath', {
            '2030-01-01': [64, 32, 7.5, 0.8, 0.02, 0],
            '2035-01-01': [82, 58, 30, 8.5, 0.9, 0.02],
            '2040-01-01': [88, 70, 44, 15, 2.0, 0.05],
        }),
        aiRationale:
            'National immigration ministries face acute political pressure and massive fiscal divergence (skilled vs. low-skilled lifetime fiscal deltas exceeding €160k per person in EU models), creating clear willingness-to-pay for legible, enforceable outcome mapping. However, extreme political and B2G procurement friction (difficulty 87) holds 2030 unicorn odds to 7.5%, with durable multi-billion enterprise value emerging in 2035 to 2040 once multi-country deployments lock in.',
        analysis: {
            archetype: 'B2G Civic Identity & Outcome Software',
            tamAnchor: '$40B to $80B/yr global national immigration, border administration, and integration IT spend',
            revenueModel: 'Upfront B2G legacy database integration fees + per-active-case throughput SaaS tiers',
            valuationMultiple: '10x to 15x ARR (entrenched multi-year government system of record)',
            agiSensitivity: 'Physical & Trust Shield',
            agiSensitivityNote:
                'Generic models get cheaper, while state-linked longitudinal tax, employment, and compliance outcome graphs become deeply entrenched and legally irreplaceable.',
            keyCatalysts: [
                'OECD democracies adopt earned-progression dashboards to replace polarized political rhetoric with computable fiscal metrics.',
                'Integration across tax, border, and justice silos creates high switching costs and multi-decade contract retention.',
                'Pre-entry digital triage and fraud screening deliver immediate administrative cost savings for national ministries.',
            ],
            ceilingConstraints: [
                'Partisan political shifts can cancel, stall, or re-scope national immigration software contracts overnight.',
                'Strict data-sovereignty, civil-liberties, and GDPR/constitutional challenges slow cross-agency data linking.',
                'Finite number of high-budget OECD national governments caps total global logo count.',
            ],
            comparables: [
                { name: 'Tyler Technologies', valuation: '~$24B', relevance: 'Upper B2G administrative software ceiling across public-sector workflows.' },
                { name: 'ID.me', valuation: '~$1.8B', relevance: 'Direct comp for government-integrated citizen identity and verification software.' },
                { name: 'Palantir Gov', valuation: 'Multi-decacorn segment', relevance: 'Shows high contract expansion when embedded into mission-critical national infrastructure.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Pioneer National Ministry & Regional Integration Pilots',
                    revenueTarget: '$15M to $60M ARR',
                    catalyst: 'First 2 to 4 national or regional governments deploy earned-pathway dashboards and pre-entry triage.',
                },
                '2035-01-01': {
                    regime: 'Multi-Country OECD Immigration Operating System',
                    revenueTarget: '$150M to $550M ARR',
                    catalyst: 'Longitudinal cohort outcome graphs prove higher tax contribution and faster processing across 10+ nations.',
                },
                '2040-01-01': {
                    regime: 'Standardized Global Talent & Civic Progression Rail',
                    revenueTarget: '$550M to $1.8B+ ARR',
                    catalyst: 'Interoperable earned-mobility verification deployed across major destination economies.',
                },
            },
        },
    },

    helm: {
        forecast: buildForecast('helm', {
            '2030-01-01': [84, 52, 17, 2.0, 0.06, 0],
            '2035-01-01': [91, 68, 36, 9.5, 1.0, 0.02],
            '2040-01-01': [94, 74, 46, 15, 2.0, 0.06],
        }),
        aiRationale:
            'The solo-founder and tiny-team economy rides a huge tailwind from $1.27T in U.S. freelance earnings and AI-leveraged one-person companies. However, unlike the prior inflated curve, our model explicitly prices in low neglectedness and heavy Lab-Absorption risk: OpenAI, Anthropic, and Notion are racing to own AI workspaces, holding Helm to 17% unicorn odds by 2030 and capping $100B+ odds unless its human-specialist routing network locks in.',
        analysis: {
            archetype: 'Solo-Founder Agent Workspace & Specialist Network',
            tamAnchor: '$1.27T U.S. freelance economy + millions of AI-native solo founders and sub-10-person startups',
            revenueModel: 'Solo/Studio/Team SaaS tiers + metered agent runs + marketplace take rate on templates and fractional specialists',
            valuationMultiple: '8x to 14x ARR (prosumer-to-SMB workspace + specialist marketplace)',
            agiSensitivity: 'Lab-Absorption Risk',
            agiSensitivityNote:
                'High crowding around AI teammate workspaces exposes pure orchestration UIs to bundling by frontier labs; Helm survives and compounds only if taste-calibrated memory and human-specialist handoffs create real network lock-in.',
            keyCatalysts: [
                'Millions of laid-off white-collar specialists launch micro-studios and need an integrated company OS rather than chat logs.',
                'Seamless escalation from AI agents to vetted human designers, engineers, and mentors differentiates Helm from pure chatbots.',
                'Usage-based agent marketplace and public outcome benchmarks create a defensible ecosystem around the workspace.',
            ],
            ceilingConstraints: [
                'Intense crowding from frontier labs, Notion, Linear, Slack, and hundreds of agent-workspace startups.',
                'Solo founders exhibit higher churn and lower ACV than mid-market enterprises.',
                'Rapid foundation-model updates can obsolete custom workflow orchestration layers every 6 to 12 months.',
            ],
            comparables: [
                { name: 'Notion', valuation: '~$10B', relevance: 'Upper benchmark for a beloved prosumer-to-SMB operating workspace with strong brand.' },
                { name: 'Upwork', valuation: '~$2B', relevance: 'Marketplace comp for fractional specialist routing under AI disruption pressure.' },
                { name: 'Linear', valuation: '~$1.2B', relevance: 'Demonstrates high-craft workflow software winning founder mindshare in a crowded category.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Cult Favorite Solo-Founder & Micro-Studio Workspace',
                    revenueTarget: '$30M to $120M ARR',
                    catalyst: 'Taste-preserving personal context plus one-click fractional human escalation beats raw agent chat logs.',
                },
                '2035-01-01': {
                    regime: 'Default Operating System for Tiny High-ARR Companies',
                    revenueTarget: '$180M to $650M ARR',
                    catalyst: 'Combines agent observability, payroll/bounty routing, and verified specialist liquidity at scale.',
                },
                '2040-01-01': {
                    regime: 'Global Micro-Enterprise & Autonomous Org Platform',
                    revenueTarget: '$600M to $2B+ ARR',
                    catalyst: 'Hosts millions of autonomous-first solo and micro-team companies with embedded financial/specialist rails.',
                },
            },
        },
    },

    sellcraft: {
        forecast: buildForecast('sellcraft', {
            '2030-01-01': [84, 52, 16, 1.8, 0.04, 0],
            '2035-01-01': [90, 68, 36, 8.5, 0.7, 0.01],
            '2040-01-01': [93, 74, 44, 12, 1.3, 0.03],
        }),
        aiRationale:
            'Standalone AI sales roleplay is already crowded, so SellCraft must win via its three-sided loop: a consumer game (Pitch Quest) for low-CAC distribution, hiring auditions (Proving Ground), and CRM-grounded enterprise drills (Practice). Direct ties to revenue conversion support a strong path to a $1B+ B2B exit (36% by 2035), while seat compression from AI sales agents and CRM bundling strictly cap $100B+ outcomes.',
        analysis: {
            archetype: 'Gamified Sales Mastery & Revenue-Talent Loop',
            tamAnchor: '$5.2B to $12.8B sales enablement software + $35B+ revenue-talent assessment & recruiting',
            revenueModel: 'Consumer game monetization + per-candidate hiring auditions + annual enterprise seat licenses & CRM drills',
            valuationMultiple: '7x to 12x ARR (vertical B2B enablement + consumer distribution loop)',
            agiSensitivity: 'Lab-Absorption Risk',
            agiSensitivityNote:
                'Voice LLMs commoditize basic sales roleplay quickly, and autonomous AI SDRs shrink lower-tier human sales headcount; value migrates upmarket to complex human persuasion and verified hiring auditions.',
            keyCatalysts: [
                'Pitch Quest achieves Duolingo-style organic consumer growth, slashing customer acquisition cost for enterprise hiring.',
                'Live Gong/Salesforce loss integration turns real competitive objections into next-day rep drills that measurably lift win rates.',
                'Proving Ground becomes the standardized audition credential for enterprise AEs and high-ticket closers.',
            ],
            ceilingConstraints: [
                'Crowded sales-enablement and AI-roleplay field (Gong, Hyperbound, Second Nature, Salesforce Agentforce).',
                'Autonomous outbound and inbound AI agents shrink total human SDR and mid-market AE seat counts over 2030 to 2040.',
                'Enterprise training budgets are discretionary and face quick renewal scrutiny during downturns.',
            ],
            comparables: [
                { name: 'Duolingo', valuation: '~$15B', relevance: 'Upper ceiling if consumer gamification reaches mainstream persuasion and career-skill scale.' },
                { name: 'Gong', valuation: '~$7B', relevance: 'Direct enterprise revenue-intelligence benchmark sitting on live sales call data.' },
                { name: 'Highspot / Seismic', valuation: '~$3B to $4B', relevance: 'Classic B2B sales-enablement category valuation range.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'CRM-Grounded Enterprise Drills & Consumer Game Wedge',
                    revenueTarget: '$30M to $110M ARR',
                    catalyst: 'Closing the loop between live CRM call losses and daily AE drills wins sticky enterprise renewals.',
                },
                '2035-01-01': {
                    regime: 'Standardized Revenue-Talent Audition & Mastery Platform',
                    revenueTarget: '$180M to $550M ARR',
                    catalyst: 'Three-sided consumer, hiring, and enterprise flywheel creates psychometric moat beyond basic roleplay.',
                },
                '2040-01-01': {
                    regime: 'Human High-Stakes Persuasion & Negotiation Platform',
                    revenueTarget: '$500M to $1.6B+ ARR',
                    catalyst: 'Expands beyond sales into executive negotiation, fundraising, and client-advisory mastery.',
                },
            },
        },
    },

    attune: {
        forecast: buildForecast('attune', {
            '2030-01-01': [82, 48, 14, 1.5, 0.03, 0],
            '2035-01-01': [90, 66, 34, 8.0, 0.6, 0.01],
            '2040-01-01': [93, 74, 44, 13, 1.4, 0.03],
        }),
        aiRationale:
            'Over 65M U.S. couples face high friction long before paying $250/hr for crisis therapy, and Attune avoids the sycophancy trap of single-player chatbots through an encrypted bilateral Sunday Couple Sync and weekday coaching reps. Strong emotional utility supports a solid $100M to $5B consumer-subscription trajectory (34% unicorn odds by 2035), while consumer churn and $29/mo ARPU cap $100B+ outcomes.',
        analysis: {
            archetype: 'Bilateral Consumer AI Subscription',
            tamAnchor: '65M+ U.S. partnered couples; $15B+ global relationship, wellness, and preventive therapy spend',
            revenueModel: '$19/mo solo coaching + $29/mo Couple Sync subscription + premarital & post-baby lifecycle tracks',
            valuationMultiple: '5x to 10x ARR (high-retention consumer subscription / digital wellness)',
            agiSensitivity: 'Mixed',
            agiSensitivityNote:
                'Bilateral partner memory and real-world behavioral verification create a meaningful moat over generic sycophantic LLMs, though big consumer AI assistants still compete for daily personal check-ins.',
            keyCatalysts: [
                'Two-sided partner accountability lifts 12-month subscription retention far above the sub-15% wellness app average.',
                'High-intent life transitions (engagement, first baby, relocation) create repeatable low-CAC referral loops.',
                'Employer wellness, health-plan, and premarital-counselor distribution channels scale past paid social ads.',
            ],
            ceilingConstraints: [
                'Consumer wellness apps historically suffer elevated churn once acute relationship friction stabilizes.',
                'Two-sided onboarding requires convincing the more reluctant partner to stay engaged past Week 4.',
                'Privacy anxiety around intimate relationship audio and conflict logs creates high trust hurdles.',
            ],
            comparables: [
                { name: 'Duolingo', valuation: '~$15B', relevance: 'Upper ceiling for habit-forming daily consumer subscription apps with viral distribution.' },
                { name: 'Calm', valuation: '~$2B peak', relevance: 'Direct consumer mental-wellness subscription benchmark showing scale and retention ceilings.' },
                { name: 'BetterHelp / Teladoc', valuation: '~$2B to $5B', relevance: 'Illustrates large consumer therapy demand alongside high paid-marketing CAC.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'High-Retention Sunday Sync & Daily Rep Consumer App',
                    revenueTarget: '$30M to $110M ARR',
                    catalyst: 'Proven gains in Perceived Partner Responsiveness fuel organic couple-to-couple word of mouth.',
                },
                '2035-01-01': {
                    regime: 'Category-Defining Relationship & Family Operating Layer',
                    revenueTarget: '$180M to $600M ARR',
                    catalyst: 'Lifecycle tracks (parenting, family logistics, health benefits) extend subscriber LTV across years.',
                },
                '2040-01-01': {
                    regime: 'Global Interpersonal Intelligence & Emotional Wellness Brand',
                    revenueTarget: '$550M to $1.8B+ ARR',
                    catalyst: 'Default bilateral communication layer across romantic, co-parenting, and family relationships.',
                },
            },
        },
    },

    AIFounderLab: {
        forecast: buildForecast('AIFounderLab', {
            '2030-01-01': [80, 44, 10, 0.9, 0.02, 0],
            '2035-01-01': [90, 68, 36, 9.0, 0.8, 0.02],
            '2040-01-01': [94, 78, 52, 16, 2.0, 0.05],
        }),
        aiRationale:
            'AI Founder Lab attacks the $1.7T student debt overhang by pairing 48-hour proof-of-work recruitment with AI-native Venture Pods that generate sponsor revenue, micro-SaaS cash flow, and spinout equity carry. Operating cash flow de-risks the floor early (80% odds of $10M+ by 2030), while venture-studio equity lag pushes unicorn inflection into the 2035 to 2040 window (52% by 2040) as graduated pods compound.',
        analysis: {
            archetype: 'AI-Native Venture Studio & Education HoldCo',
            tamAnchor: '$1.7T+ U.S. higher-ed tuition overhang + global pre-seed venture studio & talent-building market',
            revenueModel: '$14.5k/fellow sponsor briefs & residency revenue + HoldCo micro-SaaS cash share + studio spinout equity carry',
            valuationMultiple: '1.2x to 2.0x portfolio NAV + 8x to 12x recurring operating/sponsor cash flow',
            agiSensitivity: 'Tailwind',
            agiSensitivityNote:
                'Multi-agent software harnesses slash MVP cost per venture pod by 10x, dramatically increasing the number of revenue-generating spinouts per dollar of studio overhead.',
            keyCatalysts: [
                'Early cohorts graduate multiple $10M+ ARR lean startups, establishing a YC-grade founder brand and talent magnet.',
                'Corporate sponsor prototype briefs and HoldCo micro-SaaS dividends make campuses self-funding without dilutive fundraises.',
                'Playbook replicates across underutilized college campuses and global builder hubs.',
            ],
            ceilingConstraints: [
                'Venture-studio equity takes 6 to 10 years to compound into liquid markups, delaying near-term enterprise valuation.',
                'Physical cohort capacity and mentor bandwidth limit scaling speed compared to pure self-serve software.',
                'Public and private markets often apply conglomerate or holding-company discounts to illiquid venture-studio NAV.',
            ],
            comparables: [
                { name: 'Y Combinator', valuation: 'Multi-decacorn ecosystem', relevance: 'Absolute upper ceiling for an elite founder institution compounding venture carry.' },
                { name: 'Antler', valuation: '~$1B+ AUM platform', relevance: 'Direct comp for global residency-based pre-seed company creation.' },
                { name: 'Duolingo / Coursera', valuation: '~$2B to $15B', relevance: 'Education-scale benchmarks illustrating premium on brand and measurable career outcomes.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Cash-Flow-Positive Flagship Campus & Early Studio Portfolio',
                    revenueTarget: '$25M to $80M operating cash + $200M+ gross portfolio NAV',
                    catalyst: 'First 5 to 8 cohorts prove $0-debt operator placement and repeatable Seed-stage spinouts.',
                },
                '2035-01-01': {
                    regime: 'Multi-Hub AI-Native Founder Institution & HoldCo',
                    revenueTarget: '$100M+ recurring cash + $1B to $3B+ studio equity NAV',
                    catalyst: 'Breakout alumni unicorns and cash-flowing micro-SaaS pods validate the post-MBA model.',
                },
                '2040-01-01': {
                    regime: 'Premier Global Venture-Building University Alternative',
                    revenueTarget: '$300M+ operating cash + $3B to $12B+ compounded NAV',
                    catalyst: 'Self-reinforcing alumni capital, distribution, and venture-pod network across major global cities.',
                },
            },
        },
    },

    porchfront: {
        forecast: buildForecast('porchfront', {
            '2030-01-01': [76, 40, 9.0, 0.8, 0.02, 0],
            '2035-01-01': [88, 64, 30, 6.5, 0.5, 0.01],
            '2040-01-01': [92, 72, 42, 12, 1.3, 0.03],
        }),
        aiRationale:
            'Porchfront taps deep suburban loneliness by converting idle garages into weekend coffee, sauna, and maker micro-hubs earning hosts $1k to $2k/mo net via a 5% POS cut, $39/mo Host OS, and flat-pack buildout kits. Neighborhood word-of-mouth creates a solid $100M to $1B category path (64% odds of $100M+ by 2035), while municipal zoning friction, HOA pushback, and modest per-garage GMV create a sharp drop-off above $10B.',
        analysis: {
            archetype: 'Hyperlocal Physical Third-Place Network',
            tamAnchor: '80M+ U.S. suburban single-family homes; $50B+ latent neighborhood hospitality & cottage commerce',
            revenueModel: '5% POS & pre-order take rate + $39/mo Host OS + margin on flat-pack modular garage kits',
            valuationMultiple: '5x to 9x net revenue (local commerce marketplace + modular hardware kits)',
            agiSensitivity: 'Physical & Trust Shield',
            agiSensitivityNote:
                'Pure Baumol Sanctuary: as digital feeds fill with synthetic noise, walkable real-world community hubs become scarcer and stickier, though physical ordinance and hardware logistics slow scaling.',
            keyCatalysts: [
                'Automated ZIP-code cottage-food and home-occupation compliance engine removes host permitting paralysis.',
                'Modular 15-minute acoustic, lighting, and counter conversion kits create an instantly recognizable neighborhood aesthetic.',
                'High repeat foot-traffic density turns weekend pop-ups into recurring neighbor membership dues.',
            ],
            ceilingConstraints: [
                'Host net earnings of $1k to $2k/mo yield modest platform revenue per node (~$1.5k to $3k/yr) compared to Airbnb.',
                'Restrictive suburban HOAs, parking disputes, and municipal zoning enforcement vary block by block.',
                'Physical hardware kit manufacturing, shipping, and neighborhood noise moderation add operational drag.',
            ],
            comparables: [
                { name: 'Airbnb', valuation: '~$85B', relevance: 'Absolute upper ceiling for converting underutilized residential real estate into a global network.' },
                { name: 'Nextdoor', valuation: '~$1B', relevance: 'Demonstrates broad neighborhood reach alongside historical difficulty extracting high local LTV.' },
                { name: 'Peerspace / Swimply', valuation: '~$100M to $300M', relevance: 'Direct peers for hourly residential and community space monetization.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Dense Walkable Suburb Clusters & Kit Playbook',
                    revenueTarget: '$20M to $75M net revenue',
                    catalyst: 'Thousands of weekend garage cafes, saunas, and workshops prove repeat neighbor density in friendly metros.',
                },
                '2035-01-01': {
                    regime: 'National Neighborhood Micro-Hub & Membership Network',
                    revenueTarget: '$150M to $500M net revenue',
                    catalyst: 'State-level cottage-commerce reforms and recurring neighbor club dues expand unit economics.',
                },
                '2040-01-01': {
                    regime: 'Global Third-Place Civic & Hyperlocal Commerce Layer',
                    revenueTarget: '$500M to $1.8B+ net revenue',
                    catalyst: 'Hundreds of thousands of micro-hubs form the social and local-commerce fabric of autonomous suburbs.',
                },
            },
        },
    },

    hearth: {
        forecast: buildForecast('hearth', {
            '2030-01-01': [74, 38, 8.5, 0.8, 0.02, 0],
            '2035-01-01': [86, 62, 28, 6.0, 0.45, 0.01],
            '2040-01-01': [90, 72, 40, 11, 1.2, 0.03],
        }),
        aiRationale:
            'Over 43M U.S. households are housing cost-burdened while 1 in 3 adults report loneliness, giving friend-native co-living strong structural tailwinds. Hearth achieves strong $100M+ odds (62% by 2035) if it stays asset-light via group-formation software, co-ownership structuring, and seasonal room exchange, while real-estate operational friction and cautionary WeLive/Common balance-sheet history keep $10B+ odds disciplined.',
        analysis: {
            archetype: 'Friend-Native Housing & Co-Living Platform',
            tamAnchor: '43.4M cost-burdened U.S. households; $100B+ shared housing, co-ownership & flexible living spend',
            revenueModel: 'Group lease/purchase structuring fees + community operations SaaS + seasonal room-exchange take rate',
            valuationMultiple: '6x to 10x net revenue (asset-light real-estate fintech & hospitality network)',
            agiSensitivity: 'Physical & Trust Shield',
            agiSensitivityNote:
                'Baumol Sanctuary anchored in real-world proximity, shared childcare, and mutual aid; completely resistant to digital AI substitution, though bounded by offline real-estate and interpersonal friction.',
            keyCatalysts: [
                'Standardized legal and lending templates make multi-friend co-buying and group-leasing turnkey.',
                'Federated seasonal room exchange turns vacant bedrooms across trusted friend communities into high-margin network liquidity.',
                'Remote and AI-flexible work patterns allow friend clusters to relocate together into lower-cost, higher-amenity compounds.',
            ],
            ceilingConstraints: [
                'Asset-heavy master-lease models have repeatedly collapsed under occupancy dips (Common, WeLive).',
                'Interpersonal governance conflicts and friend-group turnover create operational churn across houses.',
                'Local occupancy limits ("brothel laws") and traditional mortgage underwriting resist non-related group ownership.',
            ],
            comparables: [
                { name: 'Airbnb', valuation: '~$85B', relevance: 'Upper ceiling for trusted residential stay networks without owning real estate.' },
                { name: 'Pacaso', valuation: '~$1.5B peak', relevance: 'Direct comp for structured co-ownership legal, financing, and management rails.' },
                { name: 'Common / WeLive', valuation: 'Restructured / <$100M', relevance: 'Cautionary floor showing why balance-sheet lease liabilities destroy venture multiples.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Asset-Light Group-Living OS & Co-Buying Wedge',
                    revenueTarget: '$20M to $70M net revenue',
                    catalyst: 'Hundreds of friend-led houses and multi-unit clusters operate on Hearth legal, billing, and roommate rails.',
                },
                '2035-01-01': {
                    regime: 'Federated Multi-City Community & Room-Exchange Network',
                    revenueTarget: '$140M to $480M net revenue',
                    catalyst: 'Cross-community seasonal stays and specialized group-mortgage products compound network effects.',
                },
                '2040-01-01': {
                    regime: 'Mainstream Intentional Living & Co-Ownership Standard',
                    revenueTarget: '$450M to $1.6B+ net revenue',
                    catalyst: 'Default infrastructure for friend-native neighborhoods, family compounds, and distributed community campuses.',
                },
            },
        },
    },

    'wild-return': {
        forecast: buildForecast('wild-return', {
            '2030-01-01': [68, 30, 4.5, 0.3, 0.01, 0],
            '2035-01-01': [84, 58, 22, 4.0, 0.25, 0],
            '2040-01-01': [90, 72, 38, 10, 0.9, 0.01],
        }),
        aiRationale:
            '61.4% of Americans express interest in green burial while only 9 certified conservation cemeteries exist among 15,401 U.S. funeral homes, exposing a severe supply vacuum in a $25B+ domestic deathcare market. Because land acquisition, cemetery zoning, and trust-building require substantial CapEx and multi-year entitlements, 2030 unicorn odds sit at 4.5%, compounding steadily toward an SCI-style multi-billion category leader by 2040.',
        analysis: {
            archetype: 'Real-Asset Ecological Deathcare & Palliative Brand',
            tamAnchor: '$25B+ U.S. deathcare + $30B+ palliative/hospice care; 61.4% consumer demand for green options',
            revenueModel: 'Conservation burial plots + integrated palliative/ritual packages + pre-need plans & stewardship endowments',
            valuationMultiple: '10x to 15x EBITDA (predictable demographic real-asset operator + pre-need float)',
            agiSensitivity: 'Physical & Trust Shield',
            agiSensitivityNote:
                'Entirely insulated from AI deflation: aging demographics, physical conservation land, and sacred human end-of-life ritual appreciate in relative value during an abundant AGI economy.',
            keyCatalysts: [
                'Pre-need sanctuary reservations generate upfront float that lowers external land-acquisition CapEx.',
                'Partnerships with hospice providers and palliative physicians create trusted, low-CAC family referral pipelines.',
                'Conservation easements combine land-preservation tax incentives with multi-generational family brand lock-in.',
            ],
            ceilingConstraints: [
                'State cemetery board licensing, environmental permitting, and local zoning take years per sanctuary site.',
                'High upfront land and architectural pavilion CapEx restrict rapid multi-state replication.',
                'Deathcare leader Service Corporation International sits near $12B, establishing a grounded industry ceiling.',
            ],
            comparables: [
                { name: 'Service Corp International (SCI)', valuation: '~$12B', relevance: 'Largest U.S. deathcare operator, setting a realistic upper benchmark for physical scale.' },
                { name: 'Carriage Services', valuation: '~$0.6B', relevance: 'Regional funeral-home and cemetery roll-up benchmark.' },
                { name: 'Recompose', valuation: 'Early private pioneer', relevance: 'Validates strong cultural appetite for ecological end-of-life alternatives.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'First 3 to 8 Flagship Conservation Sanctuaries',
                    revenueTarget: '$15M to $50M revenue / pre-need bookings',
                    catalyst: 'Flagship metro-adjacent sanctuaries prove high family NPS, pre-need cash flow, and repeatable permitting.',
                },
                '2035-01-01': {
                    regime: 'National Ecological End-of-Life & Palliative Network',
                    revenueTarget: '$120M to $400M revenue',
                    catalyst: '25+ regional sanctuaries plus hospice partnerships establish Wild Return as the category standard.',
                },
                '2040-01-01': {
                    regime: 'Multi-Generational Conservation Deathcare Institution',
                    revenueTarget: '$450M to $1.5B+ revenue',
                    catalyst: 'Pre-need endowment float and national footprint rival legacy funeral consolidators.',
                },
            },
        },
    },

    deepguide: {
        forecast: buildForecast('deepguide', {
            '2030-01-01': [68, 30, 5.0, 0.35, 0.01, 0],
            '2035-01-01': [84, 56, 24, 5.0, 0.35, 0],
            '2040-01-01': [90, 70, 38, 10, 1.0, 0.02],
        }),
        aiRationale:
            'U.S. behavioral health is growing from $92.1B in 2025 to $132.5B by 2032, and the FDA MDMA Complete Response Letter highlighted clinical documentation and protocol consistency as decisive approval gates. Near-term federal scheduling friction restricts DeepGuide to legal ketamine clinics and state programs through 2030 (5% unicorn odds), before federal rescheduling and payer coverage drive strong 2035 to 2040 SaaS and clinical-data expansion.',
        analysis: {
            archetype: 'Regulated Clinical Copilot & Outcomes Graph',
            tamAnchor: '$92.1B (2025) to $132.5B (2032) U.S. behavioral health; ketamine & psychedelic-assisted care wedge',
            revenueModel: 'Per-seat facilitator & clinic SaaS + fair-use remote specialist safety net + de-identified outcomes data licensing',
            valuationMultiple: '8x to 14x ARR (regulated vertical healthcare SaaS + clinical registry)',
            agiSensitivity: 'Physical & Trust Shield',
            agiSensitivityNote:
                'High clinical liability and FDA REMS documentation requirements insulate DeepGuide from generic chatbots, while standardized session telemetry builds a defensible clinical-outcomes dataset.',
            keyCatalysts: [
                'Legal ketamine clinics adopt DeepGuide immediately to cut charting time and standardize patient safety protocols.',
                'FDA approval and DEA rescheduling of psilocybin or next-gen empathogens mandate REMS software compliance.',
                'De-identified longitudinal outcome data wins licensing contracts from psychiatric pharma and health insurers.',
            ],
            ceilingConstraints: [
                'Additional FDA rejections or slow DEA rescheduling could delay broad psychedelic clinic adoption past 2032.',
                'Clinic budget fragmentation and low standalone SaaS ACV cap revenue until broader behavioral health expansion.',
                'Malpractice liability and HIPAA/42 CFR Part 2 privacy rules create heavy compliance overhead.',
            ],
            comparables: [
                { name: 'Veeva Systems', valuation: '~$35B', relevance: 'Upper ceiling for regulated life-sciences and clinical-documentation cloud software.' },
                { name: 'SimplePractice', valuation: '~$1B to $2B', relevance: 'Direct benchmark for private-practice behavioral health clinic software.' },
                { name: 'Compass Pathways', valuation: '~$0.5B to $1.5B', relevance: 'Illustrates regulatory timing sensitivity across psychedelic therapeutics.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Ketamine Clinic & State-Legal Facilitator SaaS Wedge',
                    revenueTarget: '$15M to $55M ARR',
                    catalyst: 'Standardizes preparation, session safety escalation, and integration across legal interventional clinics.',
                },
                '2035-01-01': {
                    regime: 'REMS-Ready Interventional Psychiatry Intelligence Layer',
                    revenueTarget: '$130M to $450M ARR',
                    catalyst: 'Federal approvals and payer reimbursement expand deployment across thousands of behavioral clinics.',
                },
                '2040-01-01': {
                    regime: 'Continuously Learning Behavioral Health Outcomes Platform',
                    revenueTarget: '$450M to $1.5B+ ARR',
                    catalyst: 'Expands beyond psychedelics into broader complex trauma, TMS, and psychiatric care protocols.',
                },
            },
        },
    },

    'signal-house': {
        forecast: buildForecast('signal-house', {
            '2030-01-01': [80, 42, 9.5, 0.6, 0.01, 0],
            '2035-01-01': [88, 58, 22, 3.0, 0.12, 0],
            '2040-01-01': [91, 66, 30, 4.8, 0.25, 0],
        }),
        aiRationale:
            'Signal House combines OS-level 90-minute focus shields with curated post-sprint peer lounges at $24/mo Pro plus a 20% cut on host passes and technical recruiting sponsorships. Low build difficulty (49) yields rapid early traction among founders and researchers, but modest prosumer ARPU and easy feature cloning keep realistic expectations anchored in the $100M to $2B band rather than $100B+ social-media valuations.',
        analysis: {
            archetype: 'Prosumer Deep-Work & Curated Collision Network',
            tamAnchor: '$10B to $20B global prosumer productivity, focus software, and technical community spend',
            revenueModel: '$24/mo Pro subscription + 20% cut on host-curated niche room passes + technical recruiting sponsorships',
            valuationMultiple: '6x to 11x ARR (niche community subscription + creator marketplace)',
            agiSensitivity: 'Mixed',
            agiSensitivityNote:
                'Rising digital distraction and synthetic social feeds lift demand for verified human builder spaces, yet the software itself is straightforward to clone and depends heavily on host prestige and social density.',
            keyCatalysts: [
                'Flagship host-curated rooms for AI founders, ML researchers, and writers establish high-status cultural pull.',
                'Non-transferable Sparks reputation ledger keeps spam out while driving 30%+ repeat weekly sprint attendance.',
                'Recruiting sponsorships and warm co-founder/collaborator matching lift monetization far above $24/mo seats.',
            ],
            ceilingConstraints: [
                'Low $24/mo prosumer ARPU requires millions of paying subscribers to justify a $10B+ valuation.',
                'Niche focus tools (Focusmate, Gather, study Discords) historically plateau once remote-work novelty fades.',
                'Expanding beyond high-signal founders into mass markets risks diluting the exact curation that makes rooms valuable.',
            ],
            comparables: [
                { name: 'Discord', valuation: '~$15B peak', relevance: 'Absolute upper ceiling for real-time audio/presence communities at global consumer scale.' },
                { name: 'Patreon / Substack', valuation: '~$1B to $4B', relevance: 'Direct comps for host-monetized niche creator and knowledge communities.' },
                { name: 'Gather.town', valuation: '~$0.7B peak', relevance: 'Cautionary virtual-space benchmark showing retention hurdles post-hype.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'High-Signal Builder, Researcher & Writer Rooms',
                    revenueTarget: '$20M to $75M ARR',
                    catalyst: 'Canonical niche rooms and distraction shields drive habitual daily focus rituals and organic referrals.',
                },
                '2035-01-01': {
                    regime: 'Mainstream Curated Coworking & Technical Collision Network',
                    revenueTarget: '$120M to $400M ARR',
                    catalyst: 'Host-pass economy and technical recruiting layer monetize verified focus hours at high margin.',
                },
                '2040-01-01': {
                    regime: 'Global Verified-Human Deep-Work & Collaboration Graph',
                    revenueTarget: '$350M to $1.2B+ ARR',
                    catalyst: 'Serves as the default distraction-free workspace and peer discovery network for independent knowledge workers.',
                },
            },
        },
    },

    handraise: {
        forecast: buildForecast('handraise', {
            '2030-01-01': [78, 40, 8.5, 0.55, 0.01, 0],
            '2035-01-01': [87, 56, 22, 3.2, 0.14, 0],
            '2040-01-01': [90, 64, 30, 5.2, 0.28, 0],
        }),
        aiRationale:
            'Handraise replaces vague social posts and awkward DMs with structured founder briefs routed to verified operators via $50 to $500 micro-bounties and reputation credits. While adoption in startup ecosystems is fast, founder-only micro-bounties have a narrow revenue ceiling; reaching $1B+ (22% by 2035, 30% by 2040) requires expanding upmarket to disrupt legacy $15B+ enterprise expert networks like GLG and AlphaSights.',
        analysis: {
            archetype: 'Structured Expert-Routing & Micro-Bounty Graph',
            tamAnchor: '$1B to $3B founder-advice wedge expanding into $15B+ global expert-network industry',
            revenueModel: 'Take rate on $50 to $500+ expert micro-bounties + investor/enterprise routing subscriptions',
            valuationMultiple: '7x to 12x net revenue (B2B expert marketplace + reputation graph)',
            agiSensitivity: 'Mixed',
            agiSensitivityNote:
                'AI answers 70%+ of generic business questions for free, shrinking routine ask volume while sharply increasing the premium on rare, fresh, battle-tested operator judgment.',
            keyCatalysts: [
                'AI brief structuring and parallel response synthesis deliver 10x better signal per dollar than legacy expert calls.',
                'Expansion from startup founders into hedge funds, PE diligence, and corporate strategy taps high-ACV budgets.',
                'Contributor reputation graphs double as warm deal-flow and advisory funnels for angels and operators.',
            ],
            ceilingConstraints: [
                'Advancing AI models substitute for a large share of straightforward technical and pricing advice.',
                'Micro-bounty unit sizes ($50 to $150) generate small platform take dollars unless paired with enterprise contracts.',
                'LinkedIn, X, and entrenched expert networks (GLG, AlphaSights) control existing professional identity graphs.',
            ],
            comparables: [
                { name: 'AlphaSights', valuation: '~$4B', relevance: 'High-margin modern benchmark for institutional expert-network matching.' },
                { name: 'GLG', valuation: '~$3B', relevance: 'Legacy expert-network incumbent demonstrating both global demand and scaling limits.' },
                { name: 'AngelList', valuation: '~$4B', relevance: 'Shows venture-network ceiling when pairing founder tooling with capital workflows.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Startup Founder & Technical Operator Braintrust',
                    revenueTarget: '$20M to $70M net revenue',
                    catalyst: 'High-trust operator routing turns messy founder asks into same-day structured decisions.',
                },
                '2035-01-01': {
                    regime: 'Async AI-Routed Challenger to Legacy Expert Networks',
                    revenueTarget: '$120M to $420M net revenue',
                    catalyst: 'Investors and enterprises adopt Handraise for rapid, auditable primary diligence briefs.',
                },
                '2040-01-01': {
                    regime: 'Global Verified Human-Judgment Routing Exchange',
                    revenueTarget: '$350M to $1.2B+ net revenue',
                    catalyst: 'Monetizes scarce real-world human expertise and tacit context that public AI models lack.',
                },
            },
        },
    },

    biowalls: {
        forecast: buildForecast('biowalls', {
            '2030-01-01': [66, 26, 3.5, 0.15, 0, 0],
            '2035-01-01': [82, 50, 16, 2.0, 0.08, 0],
            '2040-01-01': [88, 64, 28, 4.2, 0.2, 0],
        }),
        aiRationale:
            'Wellness real estate is expanding from $584B in 2024 toward $1.1T by 2029, creating an affluent architectural buyer base for flush-integrated living walls with active biofiltration and biome conservation links. Hardware manufacturing, plumbing risk, and field biology servicing keep 2030 unicorn odds conservative (3.5%), yet that exact operational difficulty builds a high moat (84) supporting a durable $100M to $2B+ luxury hardware-and-service leader by 2040.',
        analysis: {
            archetype: 'Luxury Biophilic Hardware & Recurring Service',
            tamAnchor: '$584B to $1.1T wellness real estate; $25B to $40B luxury architectural biophilia wedge',
            revenueModel: 'Upfront architectural design/install fees ($25k to $250k+) + recurring telemetry & biological maintenance',
            valuationMultiple: '4x to 8x revenue / 12x to 18x recurring service EBITDA (luxury architectural hardware + service)',
            agiSensitivity: 'Physical & Trust Shield',
            agiSensitivityNote:
                'AI can render infinite biophilic interiors, but keeping real living ecosystems healthy, leak-free, and thriving inside commercial lobbies is a pure physical-operations moat.',
            keyCatalysts: [
                'Standardized flora-first modular cassettes eliminate custom plumbing failures and protect installation gross margins.',
                'Class-A office, luxury hospitality, and UHNW residential developers adopt BioWalls as signature status and air-quality assets.',
                'IoT hydration, lighting, and microbiome telemetry cut technician field-visit frequency by 50%+, widening service margins.',
            ],
            ceilingConstraints: [
                'Physical manufacturing, water-leak liability, and skilled regional biological technicians strictly pace geographic rollout.',
                'Optional fauna modules carry heightened regulatory, animal-welfare, and maintenance complexity.',
                'Luxury physical hardware and landscaping service businesses rarely command software-tier $100B+ multiples.',
            ],
            comparables: [
                { name: 'RH (Restoration Hardware)', valuation: '~$6B', relevance: 'Upper benchmark for ultra-high-design architectural lifestyle brands.' },
                { name: 'Eight Sleep', valuation: '~$1B+', relevance: 'Comparable for sensor-driven luxury wellness hardware paired with recurring subscription.' },
                { name: 'Ambius (Rentokil)', valuation: 'Multi-hundred-M unit', relevance: 'Incumbent commercial interior-landscaping service floor without architectural or bio-tech edge.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Standardized Flora-First Flagship Commercial & UHNW Installs',
                    revenueTarget: '$15M to $50M hardware & service revenue',
                    catalyst: 'Over-instrumented modular wall cassettes prove zero-leak reliability across top-tier hotels and offices.',
                },
                '2035-01-01': {
                    regime: 'Scaled Luxury Biophilic Hardware & Telemetry Service Network',
                    revenueTarget: '$100M to $350M combined revenue',
                    catalyst: 'Recurring biological-care subscriptions and biome-funding tie-ins compound high-margin regional routes.',
                },
                '2040-01-01': {
                    regime: 'Category-Defining Architectural Nature & Living-Building Brand',
                    revenueTarget: '$350M to $1.1B+ combined revenue',
                    catalyst: 'Embedded as standard wellness infrastructure in new luxury towers, campuses, and healthcare facilities.',
                },
            },
        },
    },

    afterlight: {
        forecast: buildForecast('afterlight', {
            '2030-01-01': [80, 38, 7.0, 0.35, 0, 0],
            '2035-01-01': [88, 56, 19, 2.0, 0.06, 0],
            '2040-01-01': [91, 64, 26, 3.4, 0.14, 0],
        }),
        aiRationale:
            'With 61.2M U.S. adults over 65, 63M family caregivers, and 1.72M annual Medicare hospice patients, Afterlight addresses a deeply human pain point with the lowest build difficulty in the library (44). Clear one-time family packages drive fast early adoption (80% odds of $10M+ by 2030), but episodic purchase psychology, low lifetime revenue per family, and Big Tech photo-cloud competition keep realistic valuation centered in the $100M to $1B band.',
        analysis: {
            archetype: 'Consumer Memory Archive & Caregiver Utility',
            tamAnchor: '61.2M U.S. 65+ adults, 63M caregivers & 1.72M annual hospice patients ($8B to $15B legacy spend)',
            revenueModel: 'Clear one-time family capture packages ($99 to $299) + optional multi-generational archive hosting + hospice B2B2C',
            valuationMultiple: '4x to 8x revenue (episodic consumer brand + long-tail archive storage)',
            agiSensitivity: 'Mixed',
            agiSensitivityNote:
                'As synthetic media floods culture, verified recordings of real grandparents become emotionally priceless, yet transcription and story-prompting features are easily copied by Apple, Google, and Ancestry.',
            keyCatalysts: [
                'Hospice networks, palliative care teams, and senior-living operators bundle Afterlight into family intake kits.',
                'Collaborative multi-family prompting turns one buyer into 5 to 10 invited relatives, creating organic viral loops.',
                'Long-term generational vault hosting and printed/multimedia heirloom editions expand per-family LTV.',
            ],
            ceilingConstraints: [
                'Families in end-of-life seasons resist ongoing subscriptions, creating episodic revenue that must be re-acquired annually.',
                'Low technical barriers (difficulty 44) invite rapid cloning from Apple Photos, Google Photos, Storyworth, and Ancestry.',
                'Modest per-family revenue ($150 to $400 lifetime) strictly limits path to $10B+ enterprise scale.',
            ],
            comparables: [
                { name: 'Ancestry', valuation: '~$4.7B buyout', relevance: 'Upper ceiling for a deeply trusted multi-generational family history and archive subscription.' },
                { name: 'Legacy.com', valuation: '~$300M', relevance: 'Direct comp for mainstream digital memorialization integrated with end-of-life providers.' },
                { name: 'Storyworth', valuation: '~$100M to $200M', relevance: 'Closest consumer product benchmark proving profitable family-story gift demand.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Beloved Caregiver Gift & Hospice Partnership Wedge',
                    revenueTarget: '$20M to $65M revenue',
                    catalyst: 'Emotional resonance and hospice/caregiver channels drive high-margin organic family adoption.',
                },
                '2035-01-01': {
                    regime: 'Default Generational Family Memory Vault',
                    revenueTarget: '$110M to $350M revenue',
                    catalyst: 'Multi-generational hosting and senior-care integrations establish an Ancestry-grade trust moat.',
                },
                '2040-01-01': {
                    regime: 'Global Authentic Human Heritage Archive',
                    revenueTarget: '$300M to $1B+ revenue',
                    catalyst: 'Standard family-history and verified human-voice archive spanning tens of millions of households.',
                },
            },
        },
    },

    bioark: {
        forecast: buildForecast('bioark', {
            '2030-01-01': [58, 20, 2.5, 0.12, 0, 0],
            '2035-01-01': [74, 42, 12, 1.4, 0.06, 0],
            '2040-01-01': [82, 54, 22, 3.6, 0.22, 0],
        }),
        aiRationale:
            'BioArk carries massive civilizational impact (96 biodiversity score) against a $700B annual global biodiversity finance gap, but private equity capture is structurally tighter than commercial SaaS. Because the trust and credentialing ledger must remain an open protocol to win NGO and sovereign buy-in, and grant-based conservation buyers move slowly (difficulty 86), 2030 unicorn odds sit at 2.5%, with $1B+ upside dependent on mandatory global biodiversity-credit markets emerging in the 2030s.',
        analysis: {
            archetype: 'Open-Protocol Conservation Finance & Trust Ledger',
            tamAnchor: '$700B/yr global biodiversity finance gap ($5B to $25B/yr near-term addressable funding & credit rails)',
            revenueModel: '2% to 5% verified funding routing take rate + breeder credentialing/monitoring fees + biodiversity-credit verification',
            valuationMultiple: '6x to 10x net revenue (impact-verification registry & capital-routing marketplace)',
            agiSensitivity: 'Physical & Trust Shield',
            agiSensitivityNote:
                'Vision AI and environmental DNA sensors make biological impact verification far cheaper, while real breeder reputation, CITES regulatory compliance, and physical recovery outcomes form a grounded physical moat.',
            keyCatalysts: [
                'Amphibian and threatened-species breeding wedge proves measurable survival-per-dollar metrics that attract larger institutional grants.',
                'Sovereign biodiversity-offset mandates (EU, UK Biodiversity Net Gain, Kunming-Montreal frameworks) create compliance buyers.',
                'Private family offices and corporate nature-positive funds shift from narrative NGO donations to audited BioArk portfolios.',
            ],
            ceilingConstraints: [
                'Open-protocol neutrality requirement prevents extractive monopoly pricing over NGOs and sovereign agencies.',
                'Philanthropic and conservation-grant ecosystems are deeply risk-averse, under-capitalized, and slow to adopt new rails.',
                'Complex wildlife permitting (CITES, ESA) and disease-biosecurity rules slow distributed breeder onboarding.',
            ],
            comparables: [
                { name: 'GoFundMe', valuation: '~$1B to $3B', relevance: 'Upper philanthropic and impact capital-routing take-rate benchmark.' },
                { name: 'Sylvera / Pachama', valuation: '~$100M to $300M', relevance: 'Direct comps for tech-enabled environmental verification and nature-credit ratings.' },
                { name: 'Verra / Gold Standard', valuation: 'Non-profit / sub-$1B', relevance: 'Demonstrates enormous global influence paired with constrained private equity capture.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Amphibian Recovery Wedge & Audited Breeder Ledger',
                    revenueTarget: '$10M to $40M platform & verification revenue',
                    catalyst: 'Verified husbandry telemetry and transparent outcome dashboards win anchor conservation funders.',
                },
                '2035-01-01': {
                    regime: 'Institutional Proof-of-Impact Biodiversity Funding Rail',
                    revenueTarget: '$80M to $300M platform & verification revenue',
                    catalyst: 'Compliance biodiversity credits and corporate nature budgets route billions through audited BioArk programs.',
                },
                '2040-01-01': {
                    regime: 'Global Species-Recovery & Biobanking Clearinghouse',
                    revenueTarget: '$250M to $1B+ net revenue',
                    catalyst: 'Default global verification ledger bridging sovereign, corporate, and philanthropic capital to verified ecological recovery.',
                },
            },
        },
    },
};

// Backwards-compatible alias for legacy slug lookups ('afl' -> 'AIFounderLab')
forecastDatabase['afl'] = forecastDatabase['AIFounderLab'];

const slugLookupIndex: Record<string, string> = Object.keys(forecastDatabase).reduce<Record<string, string>>(
    (acc, key) => {
        acc[key.toLowerCase()] = key;
        return acc;
    },
    {}
);

export const getForecastForSlug = (slug: string): ForecastData => {
    const exact = forecastDatabase[slug];
    if (exact) return exact;

    const normalizedKey = slugLookupIndex[slug.toLowerCase()];
    if (normalizedKey && forecastDatabase[normalizedKey]) {
        return forecastDatabase[normalizedKey];
    }

    // Calibrated fallback (strictly monotonic across thresholds and horizons) for any future idea page
    return {
        forecast: buildForecast(slug || 'default', {
            '2030-01-01': [76, 42, 12, 1.5, 0.04, 0],
            '2035-01-01': [88, 66, 36, 9.0, 0.9, 0.02],
            '2040-01-01': [93, 76, 50, 18, 2.5, 0.08],
        }),
        aiRationale:
            'A calibrated baseline venture distribution has been applied to this thesis pending a bespoke bottom-up TAM and comparable review, reflecting standard software scaling rates and power-law tail decay across 2030, 2035, and 2040.',
        analysis: {
            archetype: 'Venture-Scale AI Thesis',
            tamAnchor: 'Category-specific TAM calibration pending',
            revenueModel: 'Software / marketplace hybrid revenue rail',
            valuationMultiple: '8x to 12x net revenue',
            agiSensitivity: 'Mixed',
            agiSensitivityNote:
                'Baseline distribution assumes advancing AI lowers build cost while competition and incumbent bundling discipline long-run margins.',
            keyCatalysts: [
                'Clear initial wedge proves fast payback and repeatable organic distribution.',
                'Proprietary operational or domain data compounds switching costs over time.',
                'Category expands from point workflow into system-of-record infrastructure.',
            ],
            ceilingConstraints: [
                'Frontier model capabilities can absorb thin workflow wrappers.',
                'Enterprise procurement cycles and incumbent distribution slow near-term capture.',
                'Power-law concentration limits $100B+ outcomes to true global infrastructure layers.',
            ],
            comparables: [
                { name: 'Mid-Cap Vertical SaaS', valuation: '$1B to $10B', relevance: 'Standard category-leader benchmark for focused enterprise software.' },
            ],
            horizonMilestones: {
                '2030-01-01': {
                    regime: 'Initial Wedge Validation',
                    revenueTarget: '$25M to $90M ARR',
                    catalyst: 'Product-market fit and repeatable customer acquisition in beachhead vertical.',
                },
                '2035-01-01': {
                    regime: 'Category Leadership Scale',
                    revenueTarget: '$150M to $550M ARR',
                    catalyst: 'Compounding network or data advantages establish clear category winner.',
                },
                '2040-01-01': {
                    regime: 'Mature Platform Compounder',
                    revenueTarget: '$500M to $2B+ ARR',
                    catalyst: 'Multi-product expansion across adjacent workflows and global geographies.',
                },
            },
        },
    };
};
