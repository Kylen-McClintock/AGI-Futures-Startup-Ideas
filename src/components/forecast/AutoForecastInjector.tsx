"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import CategoryFrontierForecast from "./CategoryFrontierForecast";
import { getForecastForSlug } from "@/data/forecasts";
import { BlueprintActionBar } from "@/components/BlueprintActionBar";
import { ideas } from "@/data/ideas";

export function AutoForecastInjector() {
    const pathname = usePathname();
    const [themeConfig, setThemeConfig] = useState<{ primary?: string; secondary?: string; tertiary?: string } | null>(null);

    // Only inject on startup idea sub-pages, not the root library or static info pages or problem atlas or builder profiles
    const isExcludedRoute =
        ["/", "", "/forecasting", "/license", "/about", "/onboarding", "/login"].includes(pathname) ||
        pathname.startsWith("/problem-atlas") ||
        pathname.startsWith("/builder");

    useEffect(() => {
        if (isExcludedRoute) return;

        const extractTheme = () => {
            const mainEl = document.querySelector("main");
            if (mainEl) {
                const style = getComputedStyle(mainEl);
                const primary = style.getPropertyValue("--primary").trim();
                const secondary = style.getPropertyValue("--secondary").trim();
                const tertiary = style.getPropertyValue("--tertiary").trim();

                if (primary && primary !== themeConfig?.primary) {
                    setThemeConfig({ primary, secondary, tertiary });
                    return true;
                }
            }
            return false;
        };

        if (!extractTheme()) {
            let attempts = 0;
            const interval = setInterval(() => {
                attempts++;
                if (extractTheme() || attempts > 10) {
                    clearInterval(interval);
                }
            }, 50);
            return () => clearInterval(interval);
        }
    }, [pathname, isExcludedRoute, themeConfig?.primary]);

    if (isExcludedRoute) return null;

    const rawSlug = pathname.split("/").filter(Boolean).pop() || "";
    const matchedIdea = ideas.find((i) => i.slug.toLowerCase() === rawSlug.toLowerCase());
    const slug = matchedIdea?.slug || rawSlug;
    const forecastData = getForecastForSlug(slug);

    return (
        <section
            className="px-6 pb-24 max-w-7xl mx-auto w-full relative z-10"
            style={
                themeConfig
                    ? ({
                          "--primary": themeConfig.primary,
                          "--secondary": themeConfig.secondary,
                          "--tertiary": themeConfig.tertiary,
                      } as React.CSSProperties)
                    : undefined
            }
        >
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-16" />
            {matchedIdea && <BlueprintActionBar projectSlug={matchedIdea.slug} />}
            <CategoryFrontierForecast
                key={slug}
                initialForecast={forecastData.forecast}
                aiRationale={forecastData.aiRationale}
                analysis={forecastData.analysis}
            />
        </section>
    );
}
