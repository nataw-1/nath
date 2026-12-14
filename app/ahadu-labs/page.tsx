import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import HoverExpand, { type HoverExpandItem } from "@/components/smoothui/hover-expand";

export const metadata: Metadata = {
  title: "Ahadu Labs",
  description: "Ahadu Labs is Nathanan Daniel’s AI, Web3, and Web4 ecosystem and venture studio, building toward accountable autonomous systems.",
  openGraph: { title: "Ahadu Labs — Nathan", description: "An AI, Web3, and Web4 ecosystem for building, securing, and governing autonomous systems." },
};

const layers = [
  { id: "L1", title: "Infrastructure", description: "The foundations and core engine that power the ecosystem." },
  { id: "L2", title: "Web3 pillar", description: "N Chain-Chat, Nat-Gig, N-Merit Chain, BRRX Stablecoin, N Coffee Marketplace, and VION Protocol (shared with L3)." },
  { id: "L3", title: "AI pillar", description: "Ahadu Quant, N AI Army, Nat Alpha Kit, NeuroCommons, Aetheron, and VION Protocol (shared with L2)." },
  { id: "L4", title: "Research Lab", description: "N AI × Web3 Research Lab." },
];

const projects = [
  { name: "VION Protocol", state: "Most developed · open package", description: "A reusable control and accountability layer for AI agents. Its intended flow is define → shield → score → verify → enforce on-chain, using written rules, identity, authority limits, output gates, and stop-or-escalate rules. Public release records exist; the available information does not establish how much of the described system is implemented.", extra: "VION consolidates ZeroAgent’s privacy work, N Agent Reputation Layer trust scoring, and N-VERIFY output checking. VION Studio is the planned user-facing layer.", layer: "L2 + L3" },
  { name: "N Chain-Chat", state: "About 79% complete", description: "Wallet-based messaging on XMTP, with on-chain group access and AI agents labeled as bots.", layer: "L2" },
  { name: "Nat Alpha Kit", state: "Available through Whop", description: "A tiered product whose course teaches traders to set up their own AI market-analysis system.", layer: "L3" },
  { name: "Aetheron", state: "Stage 1 · runs when prompted", description: "A persistent intelligence layer built on the Hermes Agent engine, with identity, rules, a knowledge base of about 150+ files, and Research, CTO, and Architect modes.", layer: "L3" },
  { name: "Ahadu Quant", state: "Project description", description: "An autonomous financial analyst agent that sends structured reports through Telegram.", layer: "L3" },
];

const pillarPanels: HoverExpandItem[] = [
  { id: "infrastructure", title: "L1 · Infrastructure", description: "The foundations and core engine that power the Ahadu Labs ecosystem." },
  { id: "web3", title: "L2 · Web3", description: "N Chain-Chat, Nat-Gig, N-Merit Chain, BRRX Stablecoin, N Coffee Marketplace, and VION Protocol." },
  { id: "ai", title: "L3 · AI", description: "Ahadu Quant, N AI Army, Nat Alpha Kit, NeuroCommons, Aetheron, and VION Protocol." },
  { id: "research", title: "L4 · Research Lab", description: "N AI × Web3 Research Lab." },
];

export default function AhaduLabsPage() {
  return (
    <main id="main">
      <section className="page-hero wrap ahadu-hero"><div className="page-hero__inner">
        <p className="eyebrow">Technology venture studio · Founded by Nathan</p>
        <h1>Ahadu<br /><span className="accent">Labs.</span></h1>
        <p className="page-hero__lede">I’m building Ahadu Labs as an AI, Web3, and Web4 ecosystem. My goal is to bring together the systems I’m creating to build, secure, and govern autonomous technology.</p>
        <div className="meta-chips"><span className="meta-chip">AI · Web3 · Web4</span><span className="meta-chip">Formerly N Nexus</span><span className="meta-chip">Introduced May 2025</span></div>
      </div><div className="ahadu-hero-art"><div className="ahadu-hero-art__frame"><Image src="/ahadu-labs-brand.png" alt="Ahadu Labs gold emblem and wordmark" fill priority sizes="(max-width: 680px) 72vw, 380px" className="ahadu-hero-art__image" /></div><p className="ahadu-hero-art__caption">Ahadu Labs <span>AI · Web3 · Web4</span></p></div></section>

      <section className="section section--line"><div className="wrap org-profile-wrap"><div className="org-profile-card"><Image src="/ahadu-labs-brand.png" alt="Ahadu Labs gold emblem and wordmark" width={96} height={96} className="org-profile-avatar"/><div className="org-profile-copy"><p className="eyebrow">Ahadu Labs · official profiles</p><h2>Follow the ecosystem.</h2><p>Updates and open-source work from Ahadu Labs.</p><div className="org-profile-links"><a href="https://x.com/ahadu_labs" target="_blank" rel="noopener noreferrer">X · @ahadu_labs ↗</a><a href="https://github.com/ahadu-labs" target="_blank" rel="noopener noreferrer">GitHub · ahadu-labs ↗</a></div></div></div></div></section>

      <section className="section section--line"><div className="wrap feature-split">
        <Reveal className="feature-panel" direction="left"><div className="feature-panel__mark" aria-hidden="true">A</div><div className="feature-panel__meta"><span>AHADU / ECOSYSTEM</span><span>Build · Secure · Govern</span></div></Reveal>
        <Reveal className="split-copy" direction="right"><p className="eyebrow">The central idea</p><h2>One goal. Connected systems.</h2><p>Everything I explore in technology points toward the same goal: building, securing, and governing autonomous systems. Ahadu Labs is where I’m bringing those pieces together.</p><p className="muted">I build the products myself with AI coding tools and agents. I’m shaping Ahadu Labs as a technology venture studio where a portfolio of products and experiments can work across shared layers.</p></Reveal>
      </div></section>

      <section className="section section--line"><div className="wrap">
        <Reveal className="section-heading"><div><p className="eyebrow">Ecosystem map</p><h2>Four connected layers.</h2></div><p className="section-heading__aside">Products are grouped by the role they play. VION Protocol spans both the Web3 and AI pillars.</p></Reveal>
        <div className="pillar-grid">{layers.map((layer) => <Reveal key={layer.id}><article className="pillar-card ahadu-layer"><span className="pillar-card__index">{layer.id}</span><div><h2>{layer.title}</h2><p>{layer.description}</p></div></article></Reveal>)}</div>
      </div></section>

      <section className="section section--line"><div className="wrap">
        <Reveal className="section-heading"><div><p className="eyebrow">Interactive directory</p><h2>Explore each layer.</h2></div><p className="section-heading__aside">Select a panel to view the products and areas assigned to that layer.</p></Reveal>
        <Reveal className="lab-projects-reveal"><HoverExpand ariaLabel="Ahadu Labs ecosystem layers" className="lab-project-panels" items={pillarPanels} orientation="horizontal" /></Reveal>
      </div></section>

      <section className="section section--line"><div className="wrap">
        <Reveal className="section-heading"><div><p className="eyebrow">Active projects</p><h2>Building the control layer.</h2></div><p className="section-heading__aside">The stages and progress below reflect where I am with each project.</p></Reveal>
        <div className="ahadu-project-list">{projects.map((project, index) => <Reveal key={project.name} delay={index * .05}><article className="ahadu-project"><div className="ahadu-project__meta"><span>{project.layer}</span><span>{project.state}</span></div><h3>{project.name}</h3><p>{project.description}</p>{"extra" in project && project.extra ? <p className="ahadu-project__extra">{project.extra}</p> : null}</article></Reveal>)}</div>
      </div></section>

      <section className="cta-band wrap"><div><p className="eyebrow">Explore</p><h2>Explore my Knowledge Frontier.</h2></div><Link className="button-link" href="/thinking/">Knowledge Frontier <span aria-hidden="true">↗</span></Link></section>
    </main>
  );
}
