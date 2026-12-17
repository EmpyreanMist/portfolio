"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { reducedMotion } from "../../lib/motion";
import SiteNav from "./SiteNav";
import { LanguageProvider } from "../language/LanguageProvider";

const KineticCore = dynamic(() => import("./KineticCore"), { ssr: false });
gsap.registerPlugin(ScrollTrigger);

export default function ExperienceShell({ children, initialLanguage }) {
  const pathname = usePathname();
  const isLabs = pathname === "/labs";
  const [canRenderCore, setCanRenderCore] = useState(false);

  useEffect(() => {
    if (isLabs) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis;
    let tick;
    const sync = () => ScrollTrigger.update();
    const stop = () => {
      if (!lenis) return;
      lenis.off("scroll", sync);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenis = null;
    };
    const update = () => {
      if (!desktop.matches || reduced.matches) {
        stop();
        return;
      }
      if (lenis) return;
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: true });
      tick = (time) => lenis.raf(time * 1000);
      lenis.on("scroll", sync);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    };
    update();
    desktop.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
      stop();
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, [isLabs]);

  useEffect(() => {
    if (isLabs) return;
    let idle;
    const supported = (() => {
      try {
        const canvas = document.createElement("canvas");
        return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
      } catch {
        return false;
      }
    })();
    if (supported && !reducedMotion()) {
      idle = window.requestIdleCallback
        ? requestIdleCallback(() => setCanRenderCore(true), { timeout: 1200 })
        : setTimeout(() => setCanRenderCore(true), 500);
    }
    return () => {
      if (window.cancelIdleCallback) cancelIdleCallback(idle);
      else clearTimeout(idle);
    };
  }, [isLabs]);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("core:stage", {
        detail: { stage: pathname === "/labs" ? "playground" : "hero" },
      }),
    );
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname]);

  return (
    <>
      <div className="site-atmosphere" aria-hidden="true" />
      {!isLabs && <div
        className={`core-fallback ${canRenderCore ? "core-fallback--hidden" : ""}`}
        aria-hidden="true"
      >
        <span />
        <span />
        <span />
      </div>}
      {!isLabs && canRenderCore && <KineticCore />}
      <LanguageProvider initialLanguage={initialLanguage}>
        <SiteNav />
        {children}
      </LanguageProvider>
    </>
  );
}
