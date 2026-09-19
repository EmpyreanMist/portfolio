"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { reducedMotion } from "../../lib/motion";
import { useLanguage } from "../language/LanguageProvider";

const ShaderLab = dynamic(() => import("./ShaderLab"), { ssr: false });

function rng(seed) {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function GenerativeField({ seed }) {
  const { t } = useLanguage();
  const lines = useMemo(() => {
    const random = rng(seed);
    return Array.from({ length: 46 }, (_, i) => {
      const y = 28 + i * 8.9;
      const points = Array.from({ length: 15 }, (_, j) => {
        const x = 20 + j * 45;
        const envelope = Math.sin((j / 14) * Math.PI);
        return [
          x,
          y +
            Math.sin(j * 0.6 + i * 0.15 + seed * 0.02) *
              envelope *
              (12 + random() * 28) +
            (random() - 0.5) * 8,
        ];
      });
      return {
        path: points
          .map(
            ([x, py], j) => `${j ? "L" : "M"}${x.toFixed(1)} ${py.toFixed(1)}`,
          )
          .join(" "),
        opacity: 0.12 + i / 75,
      };
    });
  }, [seed]);
  return (
    <svg
      className="generative-svg"
      viewBox="0 0 670 480"
      role="img"
      aria-label={`${t.playground[24]} ${seed}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="field-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#7bd0e8" />
          <stop offset="1" stopColor="#477cf8" />
        </linearGradient>
      </defs>
      {lines.map((line, i) => (
        <path
          key={i}
          d={line.path}
          fill="none"
          stroke="url(#field-stroke)"
          strokeWidth={i % 7 === 0 ? 1.7 : 0.9}
          opacity={line.opacity}
        />
      ))}
    </svg>
  );
}

function InteractionLab() {
  const { t } = useLanguage();
  const zone = useRef(null);
  const ball = useRef(null);
  const state = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    targetX: 0,
    targetY: 0,
    dragging: false,
  });
  useEffect(() => {
    if (reducedMotion()) return;
    let frame;
    const animate = () => {
      const s = state.current;
      s.vx = (s.vx + (s.targetX - s.x) * 0.11) * 0.82;
      s.vy = (s.vy + (s.targetY - s.y) * 0.11) * 0.82;
      s.x += s.vx;
      s.y += s.vy;
      if (ball.current)
        ball.current.style.transform = `translate3d(${s.x}px,${s.y}px,0)`;
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);
  const move = (event) => {
    const bounds = zone.current.getBoundingClientRect();
    const x = event.clientX - (bounds.left + bounds.width / 2);
    const y = event.clientY - (bounds.top + bounds.height / 2);
    const s = state.current;
    if (s.dragging) {
      s.targetX = Math.max(
        -bounds.width * 0.36,
        Math.min(bounds.width * 0.36, x),
      );
      s.targetY = Math.max(
        -bounds.height * 0.32,
        Math.min(bounds.height * 0.32, y),
      );
    } else {
      s.targetX = x * 0.17;
      s.targetY = y * 0.17;
    }
  };
  const release = () => {
    state.current.dragging = false;
    state.current.targetX = 0;
    state.current.targetY = 0;
  };
  return (
    <div
      className="interaction-zone"
      ref={zone}
      onPointerMove={move}
      onPointerLeave={release}
      onPointerUp={release}
    >
      <div className="interaction-cross interaction-cross--a">+</div>
      <div className="interaction-cross interaction-cross--b">+</div>
      <div className="interaction-orbit interaction-orbit--one" />
      <div className="interaction-orbit interaction-orbit--two" />
      <button
        ref={ball}
        className="interaction-object"
        type="button"
        onPointerDown={(event) => {
          state.current.dragging = true;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={release}
        aria-label={t.playground[20]}
      >
        <span>
          {t.playground[18]}
          <br />
          {t.playground[19]} ↗
        </span>
      </button>
      <span className="interaction-caption">
        {t.playground[21]}
      </span>
    </div>
  );
}

function PersonalMetric() {
  const { t, language } = useLanguage();
  const [personalBests, setPersonalBests] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/monkeytype", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.personalBests) setPersonalBests(data.personalBests);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return (
    <div className="personal-metric">
      <span className="eyebrow">{t.playground[25]}</span>
      <div>
        <p>{t.playground[26]}</p>
        {personalBests && (
          <div className="personal-bests" aria-label={language === "sv" ? "Monkeytype personbästa" : "Monkeytype personal bests"}>
            {[15, 30, 60, 120].map((duration) => (
              <div className="personal-best" key={duration}>
                <span>{duration} S</span>
                <strong>{personalBests[duration]?.wpm ?? "—"}</strong>
                <small>WPM</small>
              </div>
            ))}
          </div>
        )}
        <a
          href="https://monkeytype.com/profile/EmpyreanMist"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.playground[27]} ↗
        </a>
      </div>
    </div>
  );
}

export default function PlaygroundExperiments() {
  const { t, language } = useLanguage();
  const [intensity, setIntensity] = useState(1.2);
  const [seed, setSeed] = useState(29471);
  const [webgl, setWebgl] = useState(false);
  const pointer = useRef({ x: 0, y: 0 });
  const shaderStage = useRef(null);
  const [shaderVisible, setShaderVisible] = useState(false);
  const [shaderSeen, setShaderSeen] = useState(false);
  useEffect(() => {
    try {
      setWebgl(
        !reducedMotion() &&
          !!document.createElement("canvas").getContext("webgl"),
      );
    } catch {
      setWebgl(false);
    }
    window.dispatchEvent(
      new CustomEvent("core:stage", { detail: { stage: "playground" } }),
    );
  }, []);
  useEffect(() => {
    if (!shaderStage.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShaderVisible(entry.isIntersecting);
        if (entry.isIntersecting) setShaderSeen(true);
      },
      { rootMargin: "150px" },
    );
    observer.observe(shaderStage.current);
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <section className="playground-hero section-shell">
        <span className="eyebrow">CF / {language === "sv" ? "EXPERIMENT" : "EXPERIMENTS"} / 001–003</span>
        <h1>
          {language === "sv" ? <>LEK<span>PLATS.</span></> : <>PLAY<span>GROUND.</span></>}
        </h1>
        <div>
          <p>
            {t.playground[1]}
          </p>
          <span>{t.playground[2]} ↓</span>
        </div>
      </section>
      <section className="experiment-section section-shell">
        <div className="experiment-heading">
          <span className="eyebrow">01 / {t.playground[3]}</span>
          <h2>
            {t.playground[4]}
            <br />
            <em>{t.playground[5]}</em>
          </h2>
          <p>
            {t.playground[6]}
          </p>
        </div>
        <div
          ref={shaderStage}
          className="experiment-stage shader-stage"
          onPointerMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            pointer.current = {
              x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
              y: ((event.clientY - rect.top) / rect.height) * 2 - 1,
            };
          }}
        >
          {webgl && shaderSeen ? (
            <ShaderLab
              intensity={intensity}
              pointer={pointer}
              active={shaderVisible}
            />
          ) : (
            <div
              className="shader-fallback"
              aria-label={t.playground[3]}
            />
          )}
          <div className="stage-coordinates">
            {t.playground[15]}
            <br />
            {t.playground[16]}
          </div>
        </div>
        <div className="experiment-controls">
          <label htmlFor="material-intensity">
            {t.playground[17]} <output>{Math.round(intensity * 100)}%</output>
          </label>
          <input
            id="material-intensity"
            type="range"
            min="0.5"
            max="2"
            step="0.05"
            value={intensity}
            onChange={(event) => setIntensity(Number(event.target.value))}
          />
        </div>
      </section>
      <section className="experiment-section section-shell">
        <div className="experiment-heading">
          <span className="eyebrow">02 / {t.playground[7]}</span>
          <h2>
            {t.playground[8]}
            <br />
            <em>{t.playground[9]}</em>
          </h2>
          <p>
            {t.playground[10]}
          </p>
        </div>
        <InteractionLab />
      </section>
      <section className="experiment-section section-shell">
        <div className="experiment-heading">
          <span className="eyebrow">03 / {t.playground[11]}</span>
          <h2>
            {t.playground[12]}
            <br />
            <em>{t.playground[13]}</em>
          </h2>
          <p>
            {t.playground[14]}
          </p>
        </div>
        <div className="generative-stage">
          <GenerativeField seed={seed} />
          <div className="generative-controls">
            <span>{t.playground[22]} / {seed}</span>
            <button
              type="button"
              onClick={() =>
                setSeed(
                  (current) => (Math.imul(current, 1664525) + 1013904223) >>> 0,
                )
              }
            >
              {t.playground[23]} ↗
            </button>
          </div>
        </div>
      </section>
      <section className="playground-outro section-shell">
        <PersonalMetric />
        <div className="playground-back">
          <p>{t.playground[28]}</p>
          <Link href="/">{t.playground[29]} ↖</Link>
        </div>
      </section>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} CHRISTIAN FRYKSTEN</span>
        <span>{t.playground[30]}</span>
        <Link href="/cookies">{language === "sv" ? "KAKOR" : "COOKIES"}</Link>
        <Link href="/">{t.playground[29]} ↖</Link>
      </footer>
    </>
  );
}
