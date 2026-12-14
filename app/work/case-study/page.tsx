import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case study template",
  description: "Reusable case-study structure for Nathan’s portfolio. Project-specific details will be supplied by Nathan.",
  robots: { index: false, follow: true },
};

const sections = [
  { id: "overview", index: "01 / Overview", title: "Context and goal", text: "Nathan will explain the situation, who the work was for, what needed to change, and what success meant." },
  { id: "approach", index: "02 / Approach", title: "Decisions and contribution", text: "This section will separate Nathan’s work from collaborators’ work and explain the choices, constraints, and alternatives that shaped the project." },
  { id: "build", index: "03 / Build", title: "Artifacts and process", text: "Only approved project evidence will appear here: working product, documentation, diagrams, research notes, or other materials Nathan provides and can share." },
  { id: "outcome", index: "04 / Outcome", title: "Results and learning", text: "Any result will include its source and attribution. Missing, private, or unmeasured outcomes will be described honestly, without invented metrics." },
];

export default function CaseStudyTemplatePage() {
  return (
    <main id="main">
      <section className="page-hero wrap"><div className="page-hero__inner"><p className="eyebrow"><Link href="/work/">Work</Link> / Template</p><h1>Project<br /><span className="accent">title.</span></h1><p className="page-hero__lede">This is the case-study structure. Nathan will provide the project-specific story, artifacts, and evidence before it is presented as a finished case study.</p><div className="case-meta">{[["Problem", "Awaiting Nathan’s description"], ["Nathan’s role", "Awaiting details"], ["Team", "Awaiting details"], ["Status", "Draft template"]].map(([label, value]) => <div className="case-meta__item" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></div></section>
      <section className="page-content"><div className="wrap case-layout"><div className="case-body"><div className="case-visual" aria-hidden="true"><span className="case-visual__ring" /><span className="case-visual__ring" /><span className="case-visual__dot" /></div>{sections.map((section) => <section className="case-section" id={section.id} key={section.id}><p className="eyebrow">{section.index}</p><h2>{section.title}</h2><p>{section.text}</p></section>)}<div className="disclaimer">Draft template. This page is excluded from search indexing until Nathan supplies and approves a real case study.</div></div><nav className="chapter-nav" aria-label="Case study sections">{sections.map(({ id, title }) => <a href={`#${id}`} key={id}>{title.replace(/ and .*/, "")}</a>)}</nav></div></section>
      <section className="cta-band wrap"><div><p className="eyebrow">Continue</p><h2>Explore the work index.</h2></div><Link className="button-link" href="/work/">Back to work <span aria-hidden="true">↗</span></Link></section>
    </main>
  );
}
