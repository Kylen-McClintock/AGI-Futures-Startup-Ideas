"use client";
import { ArtifactSection } from "@/components/ArtifactSection";
import { InterestedButton } from "@/components/InterestedButton";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, ArrowUpRight, Github, ExternalLink, Activity, Network, Users, ChevronDown, CheckCircle2, Shield, Globe } from "lucide-react";
import { InlineTags } from "@/components/ProjectTags";
import { ExpandableCitation } from "./components/ExpandableCitation";
import { InteractiveScoreCard } from "./components/InteractiveScoreCard";
import { AgentableArchitecture } from "./components/AgentableArchitecture";
import { HoverAcronym } from "@/components/HoverAcronym";
import { AutoForecastInjector } from "@/components/forecast/AutoForecastInjector";
import { ScrollProgress } from "@/components/ScrollProgress";
import { useState } from "react";
import { themeMap } from "@/utils/themeMap";

import heroImg from "./assets/hero.jpg";
import problemImg from "./assets/problem_peaceful_hires.jpg";
import solutionImg from "./assets/solution.jpg";
import ecosystemImg from "./assets/ecosystem.jpg";
import agingAssistedImg from "./assets/aging_assisted_hires.jpg";
import autonomousNavImg from "./assets/autonomous_nav.jpg";
import indexLeaderboardImg from "./assets/agentable_index_leaderboard.jpg";
import sharedMapImpactImg from "./assets/agentable_shared_map_impact.jpg";
import semanticDomImg from "./assets/agentable_semantic_dom.jpg";
import { NeglectednessSlider } from "@/components/NeglectednessSlider";
import { OpenSourcePriority } from "@/components/OpenSourcePriority";

// Shared Animation Settings
const FADE_UP: any = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: "easeOut" }
};

const STAGGER_CONTAINER: any = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const STAGGER_ITEM: any = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export function PageClient() {
    return (
        <main className="min-h-screen bg-[#06090c] text-[var(--tertiary)] selection:bg-[var(--primary)]/30 overflow-x-hidden font-sans pb-32" style={{ "--primary": themeMap['cyan'].hexPrimary, "--secondary": themeMap['cyan'].hexSecondary, "--tertiary": themeMap['cyan'].hexTertiary } as React.CSSProperties}>
            <ScrollProgress title="Agentable" theme="cyan" />

            {/* Top Interested Button */}
            <div className="fixed top-24 right-6 lg:right-12 z-50 animate-in fade-in slide-in-from-right-8 duration-700 delay-500 hidden sm:block">
                <InterestedButton projectSlug="agentable" />
            </div>


            {/* Ambient Background Glow */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[var(--primary)]/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-[var(--primary)]/10 rounded-full blur-[150px]" />
            </div>

            {/* Nav Space */}
            <div className="h-24 w-full" />

            {/* UNIFIED FULL-BRIGHTNESS FRAMED HERO SECTION */}
            <header className="relative z-10 px-6 pt-8 pb-20 max-w-4xl mx-auto">
                <motion.div
                    className="relative w-full aspect-[16/9] rounded-[2rem] overflow-hidden mb-10 border border-white/15 shadow-2xl shadow-[var(--primary)]/15 group"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                >
                    <Image
                        src={heroImg}
                        alt="Agentable live machine-readable UI map and autonomous execution dashboard"
                        fill
                        sizes="(max-width: 1024px) 100vw, 896px"
                        className="object-cover object-center transition-transform duration-1000 group-hover:scale-[1.02]"
                        priority
                        fetchPriority="high"
                        quality={100}
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--primary)]/10 border border-[var(--primary)]/20 text-[var(--secondary)] text-xs font-mono uppercase tracking-widest mb-6">
                        <Activity className="w-3.5 h-3.5" /> Live UI Maps
                    </div>

                    <h1 className="text-5xl sm:text-6xl md:text-7xl font-light text-white tracking-tight leading-[1.1] mb-6 font-serif">
                        Agentable
                    </h1>

                    <p className="text-xl sm:text-2xl text-[var(--secondary)] leading-snug font-light max-w-3xl mb-8">
                        <span className="text-white">Make software legible to people and AI.</span> Turns websites and apps into a machine-readable UI map, guides humans in-flow, and lets AI agents complete the same tasks.
                    </p>

                    <InlineTags
                        tags={['AI', 'Security']}
                        label="Sector"
                        theme="cyan"
                    />
                </motion.div>
            </header>

            {/* ONE-LINER THESIS */}
            <section className="px-6 py-24 bg-transparent border-y border-white/5">
                <motion.div {...FADE_UP} className="max-w-4xl mx-auto text-center">
                    <p className="text-2xl md:text-3xl lg:text-4xl text-white font-serif leading-relaxed font-light">
                        A confusing website or app is really an undocumented operating system.
                        <span className="text-[var(--secondary)]"> Agentable makes that operating system readable in real time. </span>
                        A person gets immediate help inside the flow. An AI assistant gets explicit tools instead of brittle guesses. Product teams get a live feed of where the experience is actually breaking.
                    </p>
                </motion.div>
            </section>

            {/* HEADLINE STAT */}
            <section className="px-6 py-24 max-w-5xl mx-auto">
                <motion.div {...FADE_UP} className="glass-panel p-8 md:p-16 rounded-[2.5rem] border border-[var(--primary)]/10 bg-[var(--primary)]/5 relative">
                    <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] pointer-events-none z-0">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--primary)]/10 blur-[100px] rounded-full" />
                    </div>
                    <div className="max-w-3xl relative z-10">
                        <div className="flex items-center gap-3 mb-8 text-[var(--secondary)] font-mono text-sm tracking-widest uppercase">
                            <span className="w-8 h-px bg-[var(--secondary)]/50" />
                            Economics of Confusion
                        </div>
                        <p className="text-3xl md:text-5xl font-light text-white leading-tight mb-8 font-serif">
                            AI chatbots deflect the easy FAQs—leaving the <span className="text-[var(--secondary)] font-medium">$15 to $40+</span> escalated tickets where users and agents get stuck inside the actual UI.
                        </p>
                        <p className="text-xl text-[var(--secondary)] leading-relaxed font-light">
                            Deflecting just 10% of 500,000 action-level tickets saves <span className="text-white font-normal">$0.78M–$2M+</span> per year, while 18% of U.S. online shoppers still abandon because checkout flows are too long or confusing. Clarity converts. Confusion bleeds.
                            <ExpandableCitation title="[1]" source="HDI, Metric of the Month: Support Cost per Ticket" url="https://www.thinkhdi.com/library/supportworld/2017/metric-of-month-desktop-support-cost-per-ticket" />
                            <ExpandableCitation title="[2]" source="Baymard Institute, 49 Cart Abandonment Rate Statistics" url="https://baymard.com/lists/cart-abandonment-rate" />
                        </p>
                    </div>
                </motion.div>
            </section>

            {/* PROBLEM SECTION */}
            <section className="px-6 py-24 max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div {...FADE_UP}>
                        <h2 className="text-sm font-mono tracking-widest uppercase text-[var(--primary)]/70 mb-6 flex items-center">
                            <span className="w-8 h-px bg-[var(--primary)]/30 mr-4" /> The Problem
                        </h2>
                        <h3 className="text-3xl md:text-5xl font-light text-white mb-8 font-serif">
                            Interfaces change faster than documentation.
                        </h3>
                        <p className="text-xl text-[var(--secondary)] leading-relaxed font-light mb-6">
                            Humans get stuck and bounce. AI assistants guess and fail. Both miss the long tail of edge cases, mislabeled buttons, split tests, and locale quirks.
                        </p>
                        <p className="text-xl text-[var(--secondary)] leading-relaxed font-light mb-6">
                            Product teams learn about issues late, via vague tickets. We need a simple, standard way for websites to publish current “how to use me” instructions that serve both people and agents, plus a feedback loop that converts real attempts into fixes.
                        </p>
                        <InlineTags tags={['Trust', 'Coordination']} label="Bottleneck" theme="cyan" />
                    </motion.div>
                    <motion.div
                        {...FADE_UP}
                        className="relative aspect-[4/3] rounded-[2rem] overflow-hidden order-first lg:order-last"
                    >
                        <Image
                            src={problemImg}
                            alt="Interface confusion"
                            fill
                            className="object-cover"
                            quality={100}
                        />
                    </motion.div>
                </div>
            </section>

            {/* SOLUTION HYPOTHESIS & ARCHITECTURE */}
            <section className="px-6 py-24 bg-transparent border-y border-white/5 overflow-hidden relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[var(--primary)]/10 via-transparent to-transparent pointer-events-none" />
                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div {...FADE_UP} className="max-w-3xl mb-16">
                        <h2 className="text-sm font-mono tracking-widest uppercase text-[var(--primary)]/70 mb-6 flex items-center">
                            <span className="w-8 h-px bg-[var(--primary)]/30 mr-4" /> Solution Hypothesis
                        </h2>
                        <h3 className="text-4xl text-white font-serif font-light mb-6">
                            Publish a live, machine-readable task map grounded in the actual interface.
                        </h3>
                        <p className="text-xl text-[var(--secondary)] font-light leading-relaxed mb-6">
                            Continuously validate it against what the site really renders. Then use the same spec to power human guidance and agent automation.
                        </p>
                        <p className="text-2xl text-[var(--secondary)] font-mono font-bold tracking-tight">
                            One map, two runtimes, continuous truth.
                        </p>

                        <InlineTags
                            tags={['Large Language Models', 'Autonomous Agents', 'Vision AI']}
                            label="Enabling Technology"
                            theme="cyan"
                        />
                    </motion.div>

                    <motion.div {...FADE_UP} className="relative w-full aspect-[16/9] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl mb-16 group">
                        <Image
                            src={semanticDomImg}
                            alt="Engineers inspecting a frameless floating hologram contrasting fragile legacy pixel scraping against the Agentable semantic action graph"
                            fill
                            quality={95}
                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                    </motion.div>

                    <motion.div {...FADE_UP}>
                        <AgentableArchitecture />
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-6 mt-16">
                        <motion.div {...FADE_UP} className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-[var(--primary)]/20 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mb-6">
                                <span className="font-mono text-[var(--secondary)] font-bold text-xl">1</span>
                            </div>
                            <h4 className="text-xl text-white mb-4">Dev-published updates, preferred path</h4>
                            <ul className="space-y-4 text-[var(--secondary)] font-light">
                                <li><strong className="text-[var(--secondary)]">Agent Sitemap:</strong> smaller JSON file listing core tasks. Semantic locators prefer ARIA roles over brittle CSS. Instructions stay stable.</li>
                                <li><strong className="text-[var(--secondary)]">UI Changefeed:</strong> signed JSON "what changed" feed pushing updated labels immediately.</li>
                                <li><strong className="text-[var(--secondary)]">MCP Export:</strong> exposes tasks as MCP tools automatically. Any assistant, same map. <ExpandableCitation title="[3]" source="Model Context Protocol, official specification" url="https://modelcontextprotocol.io/specification/latest" /></li>
                            </ul>
                        </motion.div>

                        <motion.div {...FADE_UP} className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-[var(--primary)]/20 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mb-6">
                                <span className="font-mono text-[var(--secondary)] font-bold text-xl">2</span>
                            </div>
                            <h4 className="text-xl text-white mb-4">Continuous validation for everyone else</h4>
                            <p className="text-[var(--secondary)] font-light leading-relaxed">
                                Risk-weighted crawls open key flows, read the <strong className="text-[var(--primary)]">Accessibility Tree</strong>, verify steps. Critical flows validate more often. Catches silent breakage on sites without published updates.
                            </p>
                        </motion.div>

                        <motion.div {...FADE_UP} className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-[var(--primary)]/20 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mb-6">
                                <span className="font-mono text-[var(--secondary)] font-bold text-xl">3</span>
                            </div>
                            <h4 className="text-xl text-white mb-4">Two runtimes, one spec</h4>
                            <ul className="space-y-4 text-[var(--secondary)] font-light">
                                <li><strong className="text-[var(--primary)]">Human Guidance Overlay:</strong> native overlay highlights the exact control and offers step-by-step fallbacks on demand.</li>
                                <li><strong className="text-[var(--primary)]">Deterministic Agent Tools:</strong> the same tasks are callable directly via MCP or frontier computer-use agents—replacing slow, brittle screenshot-guessing with verified UI actions. <ExpandableCitation title="[4]" source="Google DeepMind, Gemini Computer Use & Browser Agents" url="https://blog.google/technology/google-deepmind/gemini-computer-use-model/" /></li>
                            </ul>
                        </motion.div>

                        <motion.div {...FADE_UP} className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-[var(--primary)]/20 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mb-6">
                                <span className="font-mono text-[var(--secondary)] font-bold text-xl">4</span>
                            </div>
                            <h4 className="text-xl text-white mb-4">Secure agentic logins</h4>
                            <p className="text-[var(--secondary)] font-light leading-relaxed">
                                <strong className="text-[var(--primary)]">1Password Secure Agentic Autofill:</strong> enterprise-safe credentials for hosted agent browsers. <ExpandableCitation title="[5]" source="1Password and Browserbase Partner..." url="https://www.businesswire.com/news/home/20251008408822/en/1Password-and-Browserbase-Partner-to-Secure-Credential-Access-for-Agentic-AI-Automation" />
                            </p>
                        </motion.div>

                        <motion.div {...FADE_UP} className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-[var(--primary)]/20 transition-colors lg:col-span-2">
                            <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mb-6">
                                <span className="font-mono text-[var(--secondary)] font-bold text-xl">5</span>
                            </div>
                            <h4 className="text-xl text-white mb-4">Convert navigation into insight</h4>
                            <p className="text-[var(--secondary)] font-light leading-relaxed max-w-2xl">
                                <strong className="text-[var(--primary)]">Telemetry:</strong> logs quantitative and qualitative signals routing straight to Dev issue trackers.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ICP SECTION */}
            <section className="px-6 py-24 max-w-7xl mx-auto border-t border-white/5">
                <div className="mb-16">
                    <h2 className="text-sm font-mono tracking-widest uppercase text-[var(--primary)]/70 mb-6 flex items-center">
                        <span className="w-8 h-px bg-[var(--primary)]/30 mr-4" /> Ideal Customer Profile
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-light text-white mb-8 font-serif">
                        A specific example.
                    </h3>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    <motion.div
                        {...FADE_UP}
                        className="relative aspect-square lg:aspect-[4/3] rounded-[2rem] overflow-hidden"
                    >
                        <Image
                            src={solutionImg}
                            alt="Human and AI assistant collaboratively interacting with an organized UI map"
                            fill
                            className="object-cover"
                            quality={100}
                        />
                    </motion.div>

                    <motion.div {...FADE_UP} className="space-y-8">
                        <div className="glass-panel p-8 rounded-3xl border border-white/5 relative overflow-hidden group">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-6">
                                <span className="font-mono text-[var(--secondary)] font-bold">1</span>
                            </div>
                            <h4 className="text-xl text-white font-medium mb-3">The Problem</h4>
                            <p className="text-[var(--secondary)] leading-relaxed font-light">
                                A subscription software company maps three painful account tasks: Reset Password, Update Billing, and Change Plan.
                            </p>
                        </div>

                        <div className="glass-panel p-8 rounded-3xl border border-[var(--primary)]/20 bg-[var(--primary)]/5 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/5 to-transparent pointer-events-none" />
                            <div className="w-10 h-10 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mb-6 relative z-10">
                                <span className="font-mono text-[var(--secondary)] font-bold">2</span>
                            </div>
                            <h4 className="text-xl text-[var(--secondary)] font-medium mb-3 relative z-10">The Resolution</h4>
                            <p className="text-[var(--tertiary)] leading-relaxed font-light relative z-10 pb-4 border-b border-[var(--primary)]/10 mb-4">
                                A confused admin asks for help, the overlay points to the exact control and explains the next step, and the same underlying map exposes a tool that the company’s support copilot can call directly.
                            </p>
                            <p className="text-[var(--tertiary)] leading-relaxed font-light relative z-10">
                                Support volume drops, retries fall, and the product team gets screenshots plus transcript snippets showing exactly where the flow broke.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* EXPANDED USE CASES */}
            <section className="px-6 py-12 pb-24 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Universal Accessibility */}
                    <motion.div {...FADE_UP} className="group cursor-pointer">
                        <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-6 border border-white/5 group-hover:border-[var(--primary)]/30 transition-colors duration-500">
                            <div className="absolute inset-0 bg-[var(--primary)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay" />
                            <Image
                                src={agingAssistedImg}
                                fill
                                className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                                alt="Older person guided by AI agent through a website"
                            />
                        </div>
                        <h4 className="text-2xl text-white font-serif mb-3 group-hover:text-[var(--secondary)] transition-colors">Universal Accessibility</h4>
                        <p className="text-[var(--secondary)] font-light leading-relaxed">
                            Making complex software accessible to everyone, from enterprise admins to elderly users.
                        </p>
                    </motion.div>

                    {/* Autonomous Navigation */}
                    <motion.div {...FADE_UP} className="group cursor-pointer">
                        <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-6 border border-white/5 group-hover:border-[var(--primary)]/30 transition-colors duration-500">
                            <div className="absolute inset-0 bg-[var(--primary)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay" />
                            <Image
                                src={autonomousNavImg}
                                fill
                                className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                                alt="AI agents autonomously navigating through deep, complex software architectures"
                            />
                        </div>
                        <h4 className="text-2xl text-white font-serif mb-3 group-hover:text-[var(--secondary)] transition-colors">Autonomous Navigation</h4>
                        <p className="text-[var(--secondary)] font-light leading-relaxed">
                            Exposing structural architecture so autonomous agents can navigate deep software reliably at scale.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* MARKET EVOLUTION */}
            
<div className="mb-32">
                    <div className="mb-16">
                        
                        <NeglectednessSlider 
                            score={85} 
                            interpretation="Highly neglected. Everyone is building agents to read the web, but very few are building standard protocols or bridging SDKs for websites to intentionally broadcast their actions and UI to incoming agents to facilitate zero-friction transactions."
                        />

</div>
                </div>
<section className="px-6 py-24 bg-transparent border-y border-white/5">
                <div className="max-w-4xl mx-auto">
                    <motion.div {...FADE_UP} className="mb-16">
                        <h2 className="text-sm font-mono tracking-widest uppercase text-[var(--primary)]/70 mb-6 flex items-center">
                            <span className="w-8 h-px bg-[var(--primary)]/30 mr-4" /> Market
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-light text-white font-serif mb-6">
                            This starts as a support and conversion product. It does not end there.
                        </h3>
                        <p className="text-xl text-[var(--secondary)] font-light leading-relaxed mb-6">
                            Every high-volume website pays a hidden tax for interface confusion. In an agentic web, that same tax expands. Now every important site also needs to be legible to software actors that browse, click, fill forms, and complete workflows on behalf of users.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={STAGGER_CONTAINER}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                        <motion.div variants={STAGGER_ITEM} className="glass-panel p-6 rounded-2xl border flex items-start gap-4 hover:bg-white/[0.03] transition-colors border-[var(--primary)]/20">
                            <div className="bg-[var(--primary)]/10 p-2 rounded-lg text-[var(--secondary)] shrink-0">
                                <Network className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-white mb-2 tracking-tight">Layer 1: Support & Conversion</h4>
                                <p className="text-sm text-[var(--secondary)] font-light">Enterprise teams buy because confusion is already expensive.</p>
                            </div>
                        </motion.div>

                        <motion.div variants={STAGGER_ITEM} className="glass-panel p-6 rounded-2xl border flex items-start gap-4 hover:bg-white/[0.03] transition-colors border-white/10">
                            <div className="bg-white/10 p-2 rounded-lg text-white/50 shrink-0">
                                <CheckCircle2 className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-white mb-2 tracking-tight">Layer 2: QA & Confidence</h4>
                                <p className="text-sm text-[var(--secondary)] font-light">The live UI map becomes an always-on validation layer for critical flows.</p>
                            </div>
                        </motion.div>

                        <motion.div variants={STAGGER_ITEM} className="glass-panel p-6 rounded-2xl border flex items-start gap-4 hover:bg-white/[0.03] transition-colors border-[var(--primary)]/20">
                            <div className="bg-[var(--primary)]/10 p-2 rounded-lg text-[var(--secondary)] shrink-0">
                                <Globe className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-white mb-2 tracking-tight">Layer 3: Agent Routing</h4>
                                <p className="text-sm text-[var(--secondary)] font-light">Reliably machine-readable sites get preferred treatment from assistants and marketplaces.</p>
                            </div>
                        </motion.div>

                        <motion.div variants={STAGGER_ITEM} className="glass-panel p-6 rounded-2xl border flex items-start gap-4 hover:bg-white/[0.03] transition-colors border-[var(--primary)]/20">
                            <div className="bg-[var(--primary)]/10 p-2 rounded-lg text-[var(--secondary)] shrink-0">
                                <Shield className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-white mb-2 tracking-tight">Layer 4: Web Infrastructure</h4>
                                <p className="text-sm text-[var(--secondary)] font-light">The winning company becomes the neutral trust layer between websites, humans, and AI agents.</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* WHY NOW & ECOSYSTEM */}
            <section className="px-6 py-24 max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div {...FADE_UP}>
                        <h2 className="text-sm font-mono tracking-widest uppercase text-[var(--primary)]/70 mb-6 flex items-center">
                            <span className="w-8 h-px bg-[var(--primary)]/30 mr-4" /> Why Now
                        </h2>
                        <h3 className="text-3xl md:text-5xl font-light text-white mb-8 font-serif">
                            A unique confluence of technological shifts makes this achievable today.
                        </h3>

                        <div className="space-y-6 mb-12">
                            <div className="flex gap-4 items-start">
                                <div className="w-1.5 h-1.5 rounded-full bg-[var(--primary)] mt-2 shrink-0" />
                                <p className="text-lg text-[var(--secondary)] font-light"><strong className="text-white">Raw pixel-scraping is too slow and brittle for production.</strong> Frontier computer-use agents can browse any site, but guessing from screenshots burns tokens, adds multi-second latency, and breaks on dynamic state. Sites that publish verified task maps execute 10x faster and cheaper.</p>
                            </div>
                            <div className="flex gap-4 items-start">
                                <div className="w-1.5 h-1.5 rounded-full bg-[var(--primary)] mt-2 shrink-0" />
                                <p className="text-lg text-[var(--secondary)] font-light"><strong className="text-white">A neutral protocol layer now exists.</strong> MCP and emerging WebMCP patterns make cross-model tooling portable enough for one validated UI map to serve every major assistant and browser agent.</p>
                            </div>
                            <div className="flex gap-4 items-start">
                                <div className="w-1.5 h-1.5 rounded-full bg-[var(--primary)] mt-2 shrink-0" />
                                <p className="text-lg text-[var(--secondary)] font-light"><strong className="text-white">The budget owner already exists.</strong> Support and self-serve growth teams already measure the cost of failed workflows and can justify spend on day-one deflection and conversion lift.</p>
                            </div>
                        </div>

                        <p className="text-xl text-[var(--secondary)]/90 font-serif italic mb-8">
                            "This is the moment UI metadata flips from nice-to-have documentation into revenue, support, and automation infrastructure."
                        </p>

                        <InlineTags tags={['Build Now']} label="Readiness" theme="zinc" />
                    </motion.div>
                    <motion.div
                        {...FADE_UP}
                        className="relative aspect-square lg:aspect-[4/3] rounded-[2rem] overflow-hidden"
                    >
                        <Image
                            src={ecosystemImg}
                            alt="Sprawling glowing network map of seamless human-machine coordination"
                            fill
                            className="object-cover"
                            quality={100}
                        />
                    </motion.div>
                </div>
            </section>

            {/* BUSINESS MODEL */}
            <section className="px-6 py-24 bg-transparent border-y border-white/5">
                <div className="max-w-4xl mx-auto">
                    <motion.div {...FADE_UP} className="mb-16">
                        <h2 className="text-sm font-mono tracking-widest uppercase text-[var(--primary)]/70 mb-6 flex items-center">
                            <span className="w-8 h-px bg-[var(--primary)]/30 mr-4" /> Business Model
                        </h2>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        {/* B2C */}
                        <motion.div {...FADE_UP} className="glass-panel p-8 rounded-3xl border border-white/5 relative overflow-hidden group hover:border-[var(--primary)]/30 transition-all">
                            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
                            <h3 className="text-2xl text-white font-serif mb-6 relative z-10">B2C <span className="text-[var(--primary)] font-mono text-sm uppercase tracking-widest ml-2">For People</span></h3>
                            <ul className="space-y-4 text-[var(--secondary)] font-light relative z-10">
                                <li><strong>Pro:</strong> paid access to the Human Guidance Overlay on any site.</li>
                                <li><strong>Free:</strong> no-cost plan sharing anonymous transcripts to improve maps.</li>
                                <li><strong>BYO Assistant:</strong> UI maps plug into user's AI of choice. Native overlay answers.</li>
                            </ul>
                        </motion.div>

                        {/* B2B */}
                        <motion.div {...FADE_UP} className="glass-panel p-8 rounded-3xl border border-[var(--primary)]/20 bg-[var(--primary)]/5 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/5 to-transparent pointer-events-none" />
                            <h3 className="text-2xl text-[var(--secondary)] font-serif mb-6 relative z-10">B2B <span className="text-[var(--primary)]/50 font-mono text-sm uppercase tracking-widest ml-2">For Companies</span></h3>
                            <ul className="space-y-4 text-[var(--tertiary)] font-light relative z-10">
                                <li><strong>White-label overlay:</strong> drop-in navigation support for every visitor.</li>
                                <li><strong>Verified-Current badge:</strong> pay to be continuously validated and marked current. Priority routing in AI.</li>
                                <li><strong>Developer workflow:</strong> CI checks for Agent Sitemap, MCP generation, issue tracker integrations. Pricing aligns with deflection.</li>
                            </ul>
                            <InlineTags tags={['Platform', 'Infrastructure']} theme="cyan" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* SCORES & ANALYSIS (INTERACTIVE) */}
            
                
<section className="px-6 py-24 max-w-4xl mx-auto space-y-12">
                <motion.div {...FADE_UP}>
                    <InteractiveScoreCard
                        title="Moat & Defensibility"
                        score={78}
                        type="moat"
                        defaultVisibleText="The moat is not the schema alone. The moat is the schema plus validation plus telemetry plus workflow embed."
                        expandableText={
                            <>
                                <p>The defensible asset is the growing corpus of real task maps, real failure traces, semantic locator reliability data, and before-and-after UX evidence across thousands of live interfaces.</p>
                                <p>That dataset improves task grounding, lowers false guidance, and compounds faster as more humans and agents use the same map. Once a company routes support deflection, agent automation, release checks, and issue-tracker evidence through Agentable, ripping it out means losing a working layer across multiple teams. That is real switching cost in an abundant-intelligence world.</p>
                            </>
                        }
                    />
                </motion.div>

                <motion.div {...FADE_UP}>
                    <InteractiveScoreCard
                        title="Difficulty to Market"
                        score={71}
                        type="difficulty"
                        defaultVisibleText="This is buildable now, but hard in the ways that matter. The product has to be useful across messy real-world interfaces before the market fully believes the category exists."
                        expandableText={
                            <div className="space-y-6">
                                <div>
                                    <strong className="text-white block mb-1">Tech: High Risk</strong>
                                    Cross-site semantic grounding breaks on dynamic apps, experiments, localization. <span className="text-[var(--secondary)]">Mitigation:</span> start with narrow, high-frequency workflows, prefer accessibility-tree-first grounding.
                                </div>
                                <div>
                                    <strong className="text-white block mb-1">Regulatory: Low to Medium Risk</strong>
                                    Privacy, consent, transcript storage. <span className="text-[var(--secondary)]">Mitigation:</span> make transcript capture opt-in, anonymize default event logging.
                                </div>
                                <div>
                                    <strong className="text-white block mb-1">Capital: Medium Risk</strong>
                                    Need browser automation infrastructure early. <span className="text-[var(--secondary)]">Mitigation:</span> sell measurable ticket-deflection wins before building broad horizontal infrastructure.
                                </div>
                                <div>
                                    <strong className="text-white block mb-1">Execution: High Risk</strong>
                                    Winning trust while maintaining low false-guidance. <span className="text-[var(--secondary)]">Mitigation:</span> focus on three repetitive flows first, publish hard outcome metrics.
                                </div>
                            </div>
                        }
                    />
                </motion.div>
            </section>

            {/* GTM & FUTURE EDGE */}
            <section className="px-6 py-24 bg-transparent border-y border-white/5">
                <div className="max-w-4xl mx-auto">
                    <motion.div {...FADE_UP}>
                        <h2 className="text-sm font-mono tracking-widest uppercase text-[var(--primary)]/70 mb-6 flex items-center">
                            <span className="w-8 h-px bg-[var(--primary)]/30 mr-4" /> Go-to-Market
                        </h2>
                        <h3 className="text-3xl text-white font-serif mb-6">Launch the Agentability Index</h3>
                        <p className="text-xl text-[var(--secondary)] font-light mb-10">
                            A public leaderboard ranking major websites on task clarity, validation freshness, and agent-readiness. This gives the company a built-in media engine. The best companies buy to improve their ranking and earn the Verified-Current badge.
                        </p>
                        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-3xl overflow-hidden mb-10 shadow-2xl border border-white/10 group">
                            <Image
                                src={indexLeaderboardImg}
                                alt="Product engineers inspecting the live public Agentability Index leaderboard across web categories inside a sunlit canal-side studio"
                                fill
                                quality={100}
                                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#06090c]/45 via-transparent to-transparent pointer-events-none" />
                        </div>
                        <InlineTags tags={['Technical Founder', 'Venture-Scale']} label="Founder Fit" theme="cyan" />
                    </motion.div>

                    <div className="h-px w-full bg-white/5 my-16" />

                    <motion.div {...FADE_UP}>
                        <h2 className="text-sm font-mono tracking-widest uppercase text-[var(--primary)]/70 mb-6 flex items-center">
                            <span className="w-8 h-px bg-[var(--primary)]/30 mr-4" /> AGI Future Edge
                        </h2>
                        <h3 className="text-3xl text-white font-serif mb-6">Humans and agents learn from the same map.</h3>
                        <div className="grid md:grid-cols-2 gap-8 text-[var(--secondary)] font-light">
                            <div>
                                <p className="mb-6">Human traces harden instructions. Agents stress-test edge cases at scale. The combined telemetry discovers the long tail of bugs and odd behaviors that QA misses.</p>
                                <p>Reliability compounds. As computer-use models improve, more guided steps promote to automation without changing the spec.</p>
                            </div>
                            <ul className="space-y-4 bg-black/20 p-6 rounded-2xl border border-white/5">
                                <li><strong className="text-white">De facto standard:</strong> USB-C for website intent.</li>
                                <li><strong className="text-white">Aligned monetization:</strong> Verified quality over volume.</li>
                                <li><strong className="text-white">Compounding advantage:</strong> Better models make the validator stronger.</li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* CIVILIZATIONAL IMPACT */}
            <section className="px-6 py-24 max-w-4xl mx-auto">
                <motion.div {...FADE_UP}>
                    <h2 className="text-sm font-mono tracking-widest uppercase text-[var(--primary)]/70 mb-6 flex items-center">
                        <span className="w-8 h-px bg-[var(--primary)]/30 mr-4" /> Civilizational Impact
                    </h2>
                    <h3 className="text-3xl md:text-5xl text-white font-serif font-light mb-8 leading-tight">
                        If AI agents become a major way humans interact with digital systems, then <span className="text-[var(--secondary)]">legibility becomes a safety primitive</span>.
                    </h3>
                    <p className="text-xl text-[var(--secondary)] font-light leading-relaxed mb-10">
                        Agentable pushes the internet toward a future where software does less blind guessing and more explicit, inspectable action. A web that can explain itself to both humans and machines is easier to navigate, easier to audit, and easier to trust.
                    </p>

                    <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-3xl overflow-hidden mb-12 shadow-2xl border border-white/10 group">
                        <Image
                            src={sharedMapImpactImg}
                            alt="Grandmother and grandson smiling together on a sunlit sofa as a clean guided cursor highlights a flight booking step on a glass tablet"
                            fill
                            quality={100}
                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#06090c]/45 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <CivilizationalImpactCard />

                    <p className="text-xl text-[var(--secondary)] font-serif italic text-center mt-12 bg-[var(--primary)]/5 p-8 rounded-2xl border border-[var(--primary)]/10">
                        "In the biggest version of the story, Agentable becomes the trust and clarity layer for the agentic web. That is a large company. More importantly, it is useful civilization-scale plumbing."
                    </p>
                </motion.div>
            </section>

<div className="mb-16">
                    <OpenSourcePriority 
                        civilizationalImpactScore={74}
                        neglectednessScore={85}
                        ideaSpecificText="Open-sourcing Agentable’s UI translation layer accelerates the entire agentic ecosystem by creating a shared standard, preventing a few massive players from taxing all machine-readable software."
                    />
                </div>



            {/* KPIs & EXPERIMENTS */}
            <section className="px-6 py-24 bg-transparent border-y border-white/5">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
                    <motion.div {...FADE_UP} className="space-y-12">
                        <div>
                            <h2 className="text-sm font-mono tracking-widest uppercase text-[var(--primary)]/70 mb-6 flex items-center">
                                <span className="w-8 h-px bg-[var(--primary)]/30 mr-4" /> KPIs
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="glass-panel p-4 rounded-xl border border-white/5 hover:border-[var(--primary)]/20 bg-black/20 transition-colors">
                                    <div className="text-[var(--secondary)] font-mono tracking-wider text-xs uppercase mb-1 flex items-center gap-2"><Activity className="w-3.5 h-3.5" /> Coverage</div>
                                    <div className="text-sm text-[var(--tertiary)] font-light">Top-20 task coverage rate</div>
                                </div>
                                <div className="glass-panel p-4 rounded-xl border border-white/5 hover:border-[var(--primary)]/20 bg-black/20 transition-colors">
                                    <div className="text-[var(--secondary)] font-mono tracking-wider text-xs uppercase mb-1 flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5" /> Success</div>
                                    <div className="text-sm text-[var(--tertiary)] font-light">Task success rate for mapped flows</div>
                                </div>
                                <div className="glass-panel p-4 rounded-xl border border-white/5 hover:border-[var(--primary)]/20 bg-black/20 transition-colors">
                                    <div className="text-[var(--secondary)] font-mono tracking-wider text-xs uppercase mb-1 flex items-center gap-2"><Shield className="w-3.5 h-3.5" /> Deflection</div>
                                    <div className="text-sm text-[var(--tertiary)] font-light">Ticket deflection on mapped tasks</div>
                                </div>
                                <div className="glass-panel p-4 rounded-xl border border-white/5 hover:border-[var(--primary)]/20 bg-black/20 transition-colors">
                                    <div className="text-[var(--secondary)] font-mono tracking-wider text-xs uppercase mb-1 flex items-center gap-2"><Activity className="w-3.5 h-3.5" /> Efficiency</div>
                                    <div className="text-sm text-[var(--tertiary)] font-light">Step retry rate</div>
                                </div>
                                <div className="glass-panel p-4 rounded-xl border border-white/5 hover:border-[var(--primary)]/20 bg-black/20 transition-colors">
                                    <div className="text-[var(--secondary)] font-mono tracking-wider text-xs uppercase mb-1 flex items-center gap-2"><Globe className="w-3.5 h-3.5" /> Reliability</div>
                                    <div className="text-sm text-[var(--tertiary)] font-light">Semantic locator match reliability</div>
                                </div>
                                <div className="glass-panel p-4 rounded-xl border border-white/5 hover:border-[var(--primary)]/20 bg-black/20 transition-colors">
                                    <div className="text-[var(--secondary)] font-mono tracking-wider text-xs uppercase mb-1 flex items-center gap-2"><Users className="w-3.5 h-3.5" /> Satisfaction</div>
                                    <div className="text-sm text-[var(--tertiary)] font-light">Post-task NPS & time-to-fix</div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-sm font-mono tracking-widest uppercase text-[var(--primary)]/70 mb-6 flex items-center">
                                <span className="w-8 h-px bg-[var(--primary)]/30 mr-4" /> Transferable Insight
                            </h2>
                            <p className="text-xl text-[var(--secondary)] font-light leading-relaxed">
                                The non-obvious lesson is that the same structured layer that makes software usable by AI often makes it better for humans too. Build machine legibility at the point of action, and you usually get clearer UX, better analytics, and lower support burden as a side effect.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div {...FADE_UP} className="space-y-8">
                        {/* First Experiment */}
                        <details className="group glass-panel p-6 rounded-3xl border border-white/5 bg-black/20 [&_summary::-webkit-details-marker]:hidden cursor-pointer">
                            <summary className="flex items-center justify-between text-white">
                                <h3 className="text-xl font-serif">First Experiment</h3>
                                <ChevronDown className="w-5 h-5 transition-transform duration-300 group-open:rotate-180 text-[var(--primary)]" />
                            </summary>
                            <div className="mt-6 text-[var(--secondary)] font-light leading-relaxed border-t border-white/5 pt-6 space-y-4">
                                <p><strong className="text-white block mb-1">Quick falsifiable hypothesis:</strong> for one high-friction account flow, a live UI map plus guidance overlay will reduce failed completions by at least <strong className="text-[var(--secondary)]">20%</strong> versus control within two weeks.</p>
                                <p><strong className="text-white block mb-1">Smallest real test:</strong> instrument one flow, recruit 200 sessions, turn on the overlay for half, and compare completion rate, retries, and support contacts. If the effect is weak, the problem is not yet painful enough or the map is not precise enough.</p>
                            </div>
                        </details>

                        {/* Validation Experiment */}
                        <details className="group glass-panel p-6 rounded-3xl border border-white/5 bg-black/20 [&_summary::-webkit-details-marker]:hidden cursor-pointer">
                            <summary className="flex items-center justify-between text-white">
                                <h3 className="text-xl font-serif">Validation Experiment</h3>
                                <ChevronDown className="w-5 h-5 transition-transform duration-300 group-open:rotate-180 text-[var(--primary)]" />
                            </summary>
                            <div className="mt-6 text-[var(--secondary)] font-light leading-relaxed border-t border-white/5 pt-6 space-y-4">
                                <p>Run a 30-day pilot on three high-volume flows: Reset Password, Update Billing, Change Plan.</p>
                                <ol className="list-decimal pl-5 space-y-2 mb-4">
                                    <li>Publish your Agent Sitemap and UI Changefeed.</li>
                                    <li>Enable the overlay for 20% of sessions.</li>
                                    <li>Expose MCP tools to one assistant integration.</li>
                                </ol>
                                <p><strong className="text-white block mb-1">Win criteria:</strong> at least <strong className="text-[var(--secondary)]">10% ticket deflection</strong> on those tasks, at least <strong className="text-[var(--secondary)]">25% fewer step retries</strong>, and a ranked list of long-tail UX issues with screenshots and optional transcript snippets. Then expand.</p>
                            </div>
                        </details>
                    </motion.div>
                </div>
            </section>

            {/* REFERENCES */}
            <section className="px-6 py-24 max-w-4xl mx-auto border-t border-white/5">
                <details className="group [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex items-center justify-between cursor-pointer text-[var(--primary)] hover:text-white transition-colors duration-300">
                        <h2 className="text-sm font-mono tracking-widest uppercase">Acronyms & References</h2>
                        <ChevronDown className="w-5 h-5 transition-transform duration-300 group-open:rotate-180" />
                    </summary>
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="overflow-hidden mt-8 text-sm text-[var(--secondary)] font-light space-y-4"
                    >
                        <p className="flex flex-col gap-1">
                            <span className="text-white font-medium">[1] HDI, "Metric of the Month: Desktop Support Cost per Ticket."</span>
                            <a href="https://www.thinkhdi.com/library/supportworld/2017/metric-of-month-desktop-support-cost-per-ticket" target="_blank" className="text-[var(--primary)] hover:text-[var(--secondary)] hover:underline inline-flex items-center gap-1 transition-colors">
                                www.thinkhdi.com/library/supportworld/2017 <ArrowUpRight className="w-3 h-3" />
                            </a>
                        </p>
                        <p className="flex flex-col gap-1">
                            <span className="text-white font-medium">[2] Baymard Institute, "49 Cart Abandonment Rate Statistics."</span>
                            <a href="https://baymard.com/lists/cart-abandonment-rate" target="_blank" className="text-[var(--primary)] hover:text-[var(--secondary)] hover:underline inline-flex items-center gap-1 transition-colors">
                                baymard.com/lists/cart-abandonment-rate <ArrowUpRight className="w-3 h-3" />
                            </a>
                        </p>
                        <p className="flex flex-col gap-1">
                            <span className="text-white font-medium">[3] Model Context Protocol, official specification.</span>
                            <a href="https://modelcontextprotocol.io/specification/latest" target="_blank" className="text-[var(--primary)] hover:text-[var(--secondary)] hover:underline inline-flex items-center gap-1 transition-colors">
                                modelcontextprotocol.io <ArrowUpRight className="w-3 h-3" />
                            </a>
                        </p>
                        <p className="flex flex-col gap-1">
                            <span className="text-white font-medium">[4] Google, "Introducing the Gemini 2.5 Computer Use model."</span>
                            <a href="https://blog.google/technology/google-deepmind/gemini-computer-use-model/" target="_blank" className="text-[var(--primary)] hover:text-[var(--secondary)] hover:underline inline-flex items-center gap-1 transition-colors">
                                blog.google/technology/google-deepmind <ArrowUpRight className="w-3 h-3" />
                            </a>
                        </p>
                        <p className="flex flex-col gap-1">
                            <span className="text-white font-medium">[5] Business Wire, "1Password and Browserbase Partner..."</span>
                            <a href="https://www.businesswire.com/news/home/20251008408822/en/1Password-and-Browserbase-Partner-to-Secure-Credential-Access-for-Agentic-AI-Automation" target="_blank" className="text-[var(--primary)] hover:text-[var(--secondary)] hover:underline inline-flex items-center gap-1 transition-colors">
                                businesswire.com <ArrowUpRight className="w-3 h-3" />
                            </a>
                        </p>
                        <p className="flex flex-col gap-1">
                            <span className="text-white font-medium">[6] IDC, "Worldwide Spending on Artificial Intelligence Forecast..."</span>
                            <a href="https://my.idc.com/getdoc.jsp?containerId=prUS52530724" target="_blank" className="text-[var(--primary)] hover:text-[var(--secondary)] hover:underline inline-flex items-center gap-1 transition-colors">
                                my.idc.com <ArrowUpRight className="w-3 h-3" />
                            </a>
                        </p>
                        <p className="flex flex-col gap-1">
                            <span className="text-white font-medium">[7] Grand View Research, "AI Agents Market Size..."</span>
                            <a href="https://www.grandviewresearch.com/industry-analysis/ai-agents-market-report" target="_blank" className="text-[var(--primary)] hover:text-[var(--secondary)] hover:underline inline-flex items-center gap-1 transition-colors">
                                grandviewresearch.com <ArrowUpRight className="w-3 h-3" />
                            </a>
                        </p>
                        <p className="flex flex-col gap-1">
                            <span className="text-white font-medium">[8] UC Today, "Gartner Predicts 40% of Enterprise Apps..."</span>
                            <a href="https://www.uctoday.com/unified-communications/gartner-predicts-40-of-enterprise-apps-will-feature-ai-agents-by-2026/" target="_blank" className="text-[var(--primary)] hover:text-[var(--secondary)] hover:underline inline-flex items-center gap-1 transition-colors">
                                uctoday.com <ArrowUpRight className="w-3 h-3" />
                            </a>
                        </p>
                    </motion.div>
                </details>
            </section>

        
                {/* Auto Forecast Component */}
                <AutoForecastInjector />

                <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-20" />

                {/* Proof of Work / Artifacts Section */}
                <ArtifactSection projectSlug="agentable" />

                {/* Bottom Interested Button */}
                <div className="flex justify-center mt-32 mb-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <InterestedButton projectSlug="agentable" />
                </div>
            </main>
    );
}

function CivilizationalImpactCard() {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-[var(--primary)]/20 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/10 to-transparent pointer-events-none" />
            <div className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
                    <h4 className="text-xl text-[var(--secondary)] font-mono uppercase tracking-widest flex items-center gap-2">
                        <Globe className="w-5 h-5" /> Overall Impact Score
                    </h4>
                    <div className="flex items-baseline gap-1 text-[var(--secondary)]">
                        <span className="text-5xl font-light tracking-tighter">54</span>
                        <span className="text-[var(--secondary)]/40 font-mono text-sm">/ 100</span>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-6">
                    <InlineTags tags={['Abundance', 'Social Trust', 'Alignment', 'Differentially Defensive']} theme="indigo" />
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="text-[var(--secondary)]/80 hover:text-[var(--secondary)] text-sm font-mono uppercase tracking-widest flex items-center gap-2 cursor-pointer transition-colors"
                    >
                        {isExpanded ? "Hide Sub-scores" : "View Breakdown"}
                        <motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
                            <ChevronDown className="w-4 h-4" />
                        </motion.div>
                    </button>
                </div>

                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="pt-8 mt-6 border-t border-[var(--primary)]/20 grid sm:grid-cols-2 gap-6">
                                <div className="p-4 rounded-xl bg-black/20 border border-white/5 flex justify-between items-center">
                                    <span className="text-[var(--tertiary)] font-medium">Abundance</span>
                                    <span className="text-2xl font-light text-[var(--secondary)]">61</span>
                                </div>
                                <div className="p-4 rounded-xl bg-black/20 border border-white/5 flex justify-between items-center">
                                    <span className="text-[var(--tertiary)] font-medium">Social Trust</span>
                                    <span className="text-2xl font-light text-[var(--secondary)]">58</span>
                                </div>
                                <div className="p-4 rounded-xl bg-black/20 border border-white/5 flex justify-between items-center">
                                    <span className="text-[var(--tertiary)] font-medium">Alignment</span>
                                    <span className="text-2xl font-light text-[var(--secondary)]">49</span>
                                </div>
                                <div className="p-4 rounded-xl bg-black/20 border border-white/5 flex justify-between items-center">
                                    <span className="text-[var(--tertiary)] font-medium">Differentially Defensive</span>
                                    <span className="text-2xl font-light text-[var(--secondary)]">47</span>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
