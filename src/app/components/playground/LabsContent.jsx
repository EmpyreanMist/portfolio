"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { labsCopy } from "../../data/labs";
import { useLanguage } from "../language/LanguageProvider";

const PlaygroundExperiments = dynamic(() => import("./PlaygroundExperiments"), {
  loading: () => <ExperimentLoading />,
});

function ExperimentLoading() {
  const { language } = useLanguage();
  return <p role="status">{labsCopy[language].loading}</p>;
}

export default function LabsContent() {
  const { language } = useLanguage();
  const copy = labsCopy[language];
  const [experimentsOpen, setExperimentsOpen] = useState(false);

  return (
    <>
      <header className="labs-intro labs-container">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}<br /><span>{copy.titleAccent}</span></h1>
        <div className="labs-intro-bottom">
          <p>{copy.intro}</p>
          <a className="labs-link" href="#home-assistant">{copy.jump} <span aria-hidden="true">↓</span></a>
        </div>
      </header>

      <section id="home-assistant" className="labs-project labs-container" aria-labelledby="ha-title">
        <div className="labs-project-heading">
          <div>
            <p className="eyebrow">{copy.projectLabel}</p>
            <h2 id="ha-title">{copy.projectTitle}<span aria-hidden="true">.</span></h2>
          </div>
          <ul className="labs-project-meta">
            {copy.projectMeta.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <p className="labs-project-intro">{copy.projectIntro}</p>
        <nav className="labs-index" aria-label={copy.overview}>
          {copy.cases.map((item, index) => (
            <a key={item.id} href={`#${item.id}`}>
              <span className="labs-number">0{index + 1}</span>
              <span>{item.shortTitle}</span>
              <span aria-hidden="true">↘</span>
            </a>
          ))}
        </nav>

        <div className="labs-cases">
          {copy.cases.map((item, index) => (
            <article id={item.id} className="labs-case" key={item.id} aria-labelledby={`${item.id}-title`}>
              <div className="labs-case-heading">
                <span className="labs-number">0{index + 1}</span>
                <h3 id={`${item.id}-title`}>{item.title}</h3>
                <ul className="labs-tags">{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              </div>
              <dl className="labs-case-detail">
                <div><dt>{copy.challengeLabel}</dt><dd>{item.challenge}</dd></div>
                <div><dt>{copy.solutionLabel}</dt><dd>{item.solution}</dd></div>
                <div className="labs-result"><dt>{copy.resultLabel}</dt><dd>{item.result}</dd></div>
              </dl>
            </article>
          ))}
        </div>
        <aside className="labs-takeaway" aria-labelledby="takeaway-title">
          <p className="eyebrow">{copy.takeawayLabel}</p>
          <h3 id="takeaway-title">{copy.takeawayTitle}</h3>
          <p>{copy.takeaway}</p>
        </aside>
      </section>

      <section className="labs-experiments labs-container" aria-labelledby="experiments-title">
        <p className="eyebrow">{copy.experimentsLabel}</p>
        <div className="labs-experiments-heading">
          <div>
            <h2 id="experiments-title">{copy.experimentsTitle}</h2>
            <p>{copy.experimentsIntro}</p>
          </div>
          <button type="button" className="labs-experiments-toggle" aria-expanded={experimentsOpen} aria-controls="browser-experiments" onClick={() => setExperimentsOpen((open) => !open)}>
            {experimentsOpen ? copy.hideExperiments : copy.showExperiments}
            <span aria-hidden="true">{experimentsOpen ? "−" : "+"}</span>
          </button>
        </div>
        <div id="browser-experiments" hidden={!experimentsOpen}>
          {experimentsOpen && <PlaygroundExperiments />}
        </div>
      </section>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} CHRISTIAN FRYKSTEN</span>
        <span>{copy.footer}</span>
        <Link href="/cookies">{copy.cookies}</Link>
        <Link href="/">{copy.back} <span aria-hidden="true">↖</span></Link>
      </footer>
    </>
  );
}
